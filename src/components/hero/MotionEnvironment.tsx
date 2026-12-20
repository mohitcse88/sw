import { motion, type MotionValue } from 'framer-motion';
import type { HeroSlideConfig } from '@/src/types/hero';
import { ParallaxLayer } from './ParallaxLayer';

interface MotionEnvironmentProps {
  slide: HeroSlideConfig;
  isActive: boolean;
  isPaused: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  disableMotion: boolean;
}

/**
 * Subtle layered atmospheric lighting calibrated per slide tone.
 * Pauses cleanly when inactive, paused, offscreen, or under reduced motion.
 */
export function MotionEnvironment({
  slide,
  isActive,
  isPaused,
  pointerX,
  pointerY,
  disableMotion,
}: MotionEnvironmentProps) {
  const shouldAnimate = !disableMotion && isActive && !isPaused;

  const primaryGlow =
    slide.scrimTone === 'amber'
      ? 'rgba(244, 207, 147, 0.16)'
      : slide.scrimTone === 'industrial'
        ? 'rgba(122, 216, 243, 0.12)'
        : 'rgba(122, 216, 243, 0.14)';

  const secondaryGlow =
    slide.scrimTone === 'amber'
      ? 'rgba(212, 118, 48, 0.14)'
      : 'rgba(16, 35, 51, 0.48)';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle drifting atmospheric key light */}
      <ParallaxLayer
        pointerX={pointerX}
        pointerY={pointerY}
        depthPx={18}
        disabled={disableMotion || isPaused}
        className="absolute inset-0"
      >
        <motion.div
          animate={
            shouldAnimate
              ? {
                  opacity: [0.64, 0.9, 0.64],
                  scale: [1, 1.05, 1],
                }
              : { opacity: 0.72, scale: 1 }
          }
          transition={
            shouldAnimate
              ? {
                  duration: 10,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
              : { duration: 0.35 }
          }
          className="absolute right-[-8%] top-[12%] h-[62%] w-[52%] rounded-full blur-[110px]"
          style={{
            background: `radial-gradient(circle, ${primaryGlow} 0%, transparent 72%)`,
          }}
        />
      </ParallaxLayer>

      {/* Deep horizon warmth / shadow balance */}
      <div
        className="absolute bottom-[-18%] right-[8%] h-[48%] w-[46%] rounded-full blur-[120px]"
        style={{
          background: `radial-gradient(circle, ${secondaryGlow} 0%, transparent 75%)`,
        }}
      />

      {/* Subtle top architectural hairline vignette for navbar legibility */}
      <div
        className="absolute inset-x-0 top-0 h-32"
        style={{
          background:
            'linear-gradient(180deg, rgba(7, 11, 18, 0.72) 0%, rgba(7, 11, 18, 0.25) 55%, transparent 100%)',
        }}
      />

      {/* Subtle bottom transition edge grounding slide controls */}
      <div
        className="absolute inset-x-0 bottom-0 h-44"
        style={{
          background:
            'linear-gradient(0deg, rgba(7, 11, 18, 0.94) 0%, rgba(7, 11, 18, 0.56) 52%, transparent 100%)',
        }}
      />
    </div>
  );
}
