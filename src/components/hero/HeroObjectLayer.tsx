import { Canvas } from '@react-three/fiber';
import gsap from 'gsap';
import { type MotionValue } from 'framer-motion';
import { Component, memo, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { HeroObjectConfig } from '@/src/types/hero';
import { HERO_EASE_OBJECT, detectSoftwareWebGL } from './heroMotionEngine';
import { HeroOrbitalObject, HeroStudioEnvironment } from './HeroOrbitalObject';
import { ParallaxLayer } from './ParallaxLayer';

interface ErrorBoundaryState {
  hasError: boolean;
}

class Hero3DErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface HeroObjectLayerProps {
  config: HeroObjectConfig;
  transitionKey: number;
  transitionDirection: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isPaused: boolean;
  disableMotion: boolean;
}

/**
 * 2.5D layered SVG fallback displayed when WebGL is unavailable or under reduced motion.
 */
function HeroOrbitalFallback({ config }: { config: HeroObjectConfig }) {
  return (
    <div
      className="flex h-full w-full items-center justify-center opacity-80"
      aria-label={config.label}
    >
      <svg viewBox="0 0 220 220" className="h-[88%] w-[88%]" fill="none">
        <circle
          cx="110"
          cy="110"
          r="88"
          stroke={config.metalColor}
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <ellipse
          cx="110"
          cy="110"
          rx="72"
          ry="34"
          transform="rotate(-24 110 110)"
          stroke={config.accentColor}
          strokeOpacity="0.62"
          strokeWidth="1.6"
        />
        <ellipse
          cx="110"
          cy="110"
          rx="54"
          ry="24"
          transform="rotate(38 110 110)"
          stroke={config.emissiveColor}
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <circle cx="110" cy="110" r="14" fill={config.coreTint} stroke={config.accentColor} strokeWidth="1.2" />
        <circle cx="110" cy="110" r="5" fill={config.emissiveColor} fillOpacity="0.85" />
      </svg>
    </div>
  );
}

/**
 * Layer 5 — Interactive 3D main visual object anchored cleanly per slide
 * so right-side photography (astronaut, students, rocket) stays completely unobstructed.
 * Never places CSS backdrop-filter over the WebGL canvas.
 */
export const HeroObjectLayer = memo(function HeroObjectLayer({
  config,
  transitionKey,
  transitionDirection,
  pointerX,
  pointerY,
  pointerRef,
  isPaused,
  disableMotion,
}: HeroObjectLayerProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [isDesktop, setIsDesktop] = useState(false);

  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);

  useEffect(() => {
    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  // Subtle coordinated entrance settle whenever the slide changes
  useEffect(() => {
    const el = stageRef.current;
    if (!el || disableMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.4, scale: 0.88, y: transitionDirection >= 0 ? 18 : -18 },
        {
          opacity: 0.92,
          scale: 1,
          y: 0,
          duration: 0.95,
          ease: HERO_EASE_OBJECT,
        }
      );
    }, el);

    return () => ctx.revert();
  }, [transitionKey, transitionDirection, disableMotion]);

  // Keep mobile and compact tablet viewports focused strictly on crisp photography & copy
  if (!isDesktop) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      <ParallaxLayer
        pointerX={pointerX}
        pointerY={pointerY}
        depthPx={34}
        disabled={disableMotion || isPaused}
        className={`absolute h-[210px] w-[210px] xl:h-[250px] xl:w-[250px] transition-[top,right] duration-700 ease-out ${config.anchorClass}`}
      >
        <div ref={stageRef} className="relative h-full w-full will-change-transform">
          {/* Soft atmospheric halo behind the 3D object */}
          <div
            className="absolute inset-4 rounded-full opacity-55 blur-[36px] transition-colors duration-700"
            style={{
              background: `radial-gradient(circle, ${config.emissiveColor}30 0%, transparent 70%)`,
            }}
          />

          <Hero3DErrorBoundary fallback={<HeroOrbitalFallback config={config} />}>
            {webglReady && !disableMotion ? (
              <Canvas
                dpr={isSoftwareGl ? 1 : [1, 1.75]}
                camera={{ position: [0, 0, 5.1], fov: 36 }}
                gl={{
                  alpha: true,
                  antialias: !isSoftwareGl,
                  powerPreference: 'high-performance',
                }}
                onCreated={({ gl }) => {
                  const canvasEl = gl.domElement;
                  canvasEl.addEventListener('webglcontextlost', (e) => {
                    e.preventDefault();
                    setWebglReady(false);
                  });
                }}
                style={{ background: 'transparent', width: '100%', height: '100%' }}
              >
                <HeroStudioEnvironment />
                <hemisphereLight args={['#a9d6f2', '#172230', 0.9]} />
                <directionalLight position={[4, 5, 6]} intensity={2.4} color="#fff6e8" />
                <directionalLight position={[-5, -2, 3]} intensity={1.35} color={config.emissiveColor} />
                <pointLight position={[0, -3, 2]} intensity={0.9} color={config.accentColor} />
                <HeroOrbitalObject
                  config={config}
                  transitionKey={transitionKey}
                  transitionDirection={transitionDirection}
                  pointerRef={pointerRef}
                  isPaused={isPaused}
                  disableMotion={disableMotion}
                />
              </Canvas>
            ) : (
              <HeroOrbitalFallback config={config} />
            )}
          </Hero3DErrorBoundary>
        </div>
      </ParallaxLayer>
    </div>
  );
});
