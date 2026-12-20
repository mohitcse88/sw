import gsap from 'gsap';
import { motion, useTransform, type MotionValue } from 'framer-motion';
import { memo, useEffect, useRef } from 'react';
import type { HeroSlideConfig } from '@/src/types/hero';
import { HERO_EASE_CINEMATIC } from './heroMotionEngine';
import { ParallaxLayer } from './ParallaxLayer';

interface HeroLightingLayerProps {
  slide: HeroSlideConfig;
  transitionKey: number;
  isPaused: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  disableMotion: boolean;
}

/**
 * Layer 2 — Ambient volumetric lighting & cursor-responsive specular sheen.
 * Synchronizes lighting pulse and color temperature with each slide transition.
 */
export const HeroLightingLayer = memo(function HeroLightingLayer({
  slide,
  transitionKey,
  isPaused,
  pointerX,
  pointerY,
  disableMotion,
}: HeroLightingLayerProps) {
  const pulseRef = useRef<HTMLDivElement>(null);

  // Cursor-tracked subtle radial sheen mapped cleanly to viewport coordinates
  const sheenX = useTransform(pointerX, [-1, 1], ['22%', '78%']);
  const sheenY = useTransform(pointerY, [-1, 1], ['18%', '68%']);
  const sheenBg = useTransform([sheenX, sheenY], ([x, y]) => {
    return `radial-gradient(540px circle at ${x} ${y}, ${slide.lighting.sheenColor}, transparent 70%)`;
  });

  // Brief synchronized light bloom on each scene transition
  useEffect(() => {
    const el = pulseRef.current;
    if (!el || disableMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.96, scale: 0.92 },
        {
          opacity: slide.lighting.glowOpacity,
          scale: 1,
          duration: slide.transition.durationMs / 1000,
          ease: HERO_EASE_CINEMATIC,
        }
      );
    }, el);

    return () => ctx.revert();
  }, [transitionKey, disableMotion, slide.lighting.glowOpacity, slide.transition.durationMs]);

  const shouldDrift = !disableMotion && !isPaused;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {/* Primary volumetric key light reacting to pointer depth */}
      <ParallaxLayer
        pointerX={pointerX}
        pointerY={pointerY}
        depthPx={22}
        disabled={disableMotion || isPaused}
        className="absolute inset-0"
      >
        <div
          ref={pulseRef}
          className="absolute right-[-6%] top-[6%] h-[68%] w-[56%] rounded-full blur-[110px] transition-[background] duration-700"
          style={{
            background: `radial-gradient(circle, ${slide.lighting.primaryColor} 0%, transparent 70%)`,
          }}
        />
      </ParallaxLayer>

      {/* Secondary directional rim light wash */}
      <motion.div
        animate={
          shouldDrift
            ? { opacity: [0.55, 0.82, 0.55], scale: [1, 1.04, 1] }
            : { opacity: 0.62, scale: 1 }
        }
        transition={
          shouldDrift
            ? { duration: 11, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.35 }
        }
        className="absolute inset-0 transition-[background] duration-700"
        style={{
          background: `linear-gradient(${slide.lighting.rimAngleDeg}deg, transparent 42%, ${slide.lighting.secondaryColor} 100%)`,
          opacity: 0.42,
        }}
      />

      {/* Pointer-following atmospheric light sheen (desktop only) */}
      {!disableMotion && (
        <motion.div
          className="absolute inset-0 hidden md:block transition-opacity duration-500"
          style={{
            background: sheenBg,
            opacity: isPaused ? 0.25 : 0.85,
          }}
        />
      )}

      {/* Top architectural vignette preserving navbar legibility */}
      <div
        className="absolute inset-x-0 top-0 h-32"
        style={{
          background:
            'linear-gradient(180deg, rgba(7, 11, 18, 0.78) 0%, rgba(7, 11, 18, 0.28) 56%, transparent 100%)',
        }}
      />

      {/* Grounded bottom vignette framing carousel controls */}
      <div
        className="absolute inset-x-0 bottom-0 h-48"
        style={{
          background:
            'linear-gradient(0deg, rgba(7, 11, 18, 0.96) 0%, rgba(7, 11, 18, 0.62) 50%, transparent 100%)',
        }}
      />
    </div>
  );
});
