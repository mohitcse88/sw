import type { MotionValue } from 'framer-motion';
import { memo, useEffect, useRef } from 'react';
import type { HeroParticleConfig } from '@/src/types/hero';
import { ParallaxLayer } from './ParallaxLayer';

interface Particle {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  vx: number;
  vy: number;
  depth: number;
  secondary: boolean;
  phase: number;
}

interface HeroParticleLayerProps {
  plane: 'back' | 'front';
  config: HeroParticleConfig;
  transitionKey: number;
  transitionDirection: number;
  isPaused: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  disableMotion: boolean;
}

/**
 * Layers 4 & 6 — Hardware-accelerated dual-plane atmospheric particles.
 * Renders depth-sorted dust/optics motes (or warm ascent embers on Slide 3),
 * surges subtly during slide transitions, and pauses cleanly when offscreen or paused.
 */
export const HeroParticleLayer = memo(function HeroParticleLayer({
  plane,
  config,
  transitionKey,
  transitionDirection,
  isPaused,
  pointerX,
  pointerY,
  disableMotion,
}: HeroParticleLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const surgeRef = useRef(0);
  const configRef = useRef(config);
  const dirRef = useRef(transitionDirection);

  useEffect(() => {
    configRef.current = config;
  }, [config]);

  useEffect(() => {
    dirRef.current = transitionDirection;
  }, [transitionDirection]);

  // Brief velocity impulse on slide transition
  useEffect(() => {
    if (disableMotion) return;
    surgeRef.current = 1.0;
  }, [transitionKey, disableMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let lastTime = performance.now();

    const createParticles = (w: number, h: number) => {
      const mobileScale = w < 768 ? 0.55 : 1;
      const baseCount = plane === 'back' ? configRef.current.backCount : configRef.current.frontCount;
      const count = Math.max(8, Math.round(baseCount * mobileScale));
      const list: Particle[] = [];

      for (let i = 0; i < count; i++) {
        const depth = plane === 'back' ? 0.35 + Math.random() * 0.45 : 0.72 + Math.random() * 0.45;
        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          radius:
            plane === 'back'
              ? 0.9 + Math.random() * 1.9
              : 1.6 + Math.random() * 2.8,
          alpha:
            plane === 'back'
              ? 0.14 + Math.random() * 0.28
              : 0.12 + Math.random() * 0.24,
          vx: (Math.random() - 0.5) * 14,
          vy: (Math.random() - 0.5) * 10,
          depth,
          secondary: Math.random() > 0.62,
          phase: Math.random() * Math.PI * 2,
        });
      }
      particlesRef.current = list;
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles(width, height);
    };

    const drawFrame = (now: number, advance: boolean) => {
      if (width === 0 || height === 0) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const c = configRef.current;
      ctx.clearRect(0, 0, width, height);

      if (advance && surgeRef.current > 0.005) {
        surgeRef.current *= Math.exp(-3.2 * dt);
      } else if (surgeRef.current <= 0.005) {
        surgeRef.current = 0;
      }

      const surgePush = surgeRef.current * (plane === 'front' ? 145 : 70) * (dirRef.current >= 0 ? -1 : 1);

      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];

        if (advance) {
          p.phase += dt * 0.9;
          p.x += (p.vx + c.driftX * 34 + surgePush * p.depth) * c.speedMultiplier * p.depth * dt;
          p.y += (p.vy + c.driftY * 38) * c.speedMultiplier * p.depth * dt;

          if (p.x < -12) p.x = width + 12;
          else if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          else if (p.y > height + 12) p.y = -12;
        }

        const twinkle = 0.72 + Math.sin(p.phase) * 0.28;
        const rgb = p.secondary ? c.secondaryColor : c.primaryColor;
        const a = Math.min(0.65, p.alpha * twinkle * (1 + surgeRef.current * 0.45));

        if (plane === 'front') {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.4);
          grad.addColorStop(0, `rgba(${rgb}, ${a})`);
          grad.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${rgb}, ${a})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    resize();
    drawFrame(performance.now(), false);

    window.addEventListener('resize', resize);

    if (disableMotion || isPaused) {
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    const tick = (now: number) => {
      drawFrame(now, true);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [plane, disableMotion, isPaused]);

  return (
    <div
      aria-hidden="true"
      className={
        plane === 'front'
          ? 'pointer-events-none absolute inset-0 z-20 overflow-hidden'
          : 'pointer-events-none absolute inset-0 z-10 overflow-hidden'
      }
    >
      <ParallaxLayer
        pointerX={pointerX}
        pointerY={pointerY}
        depthPx={plane === 'front' ? 40 : 18}
        disabled={disableMotion || isPaused}
        className="h-full w-full"
      >
        <canvas ref={canvasRef} className="h-full w-full block" />
      </ParallaxLayer>
    </div>
  );
});
