import { motion, type MotionValue } from 'framer-motion';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { HERO_TRANSITION_MS } from '@/src/constants/heroSlides';
import type { HeroSlideConfig } from '@/src/types/hero';
import { CinematicBackground } from './CinematicBackground';
import { MotionEnvironment } from './MotionEnvironment';

interface HeroSlideProps {
  slide: HeroSlideConfig;
  isActive: boolean;
  isFirst: boolean;
  isPaused: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  disableMotion: boolean;
  isMobile: boolean;
}

/**
 * Layered visual backdrop for an individual hero slide.
 * Crossfades smoothly between scenes while preserving crisp image quality.
 */
export function HeroSlide({
  slide,
  isActive,
  isFirst,
  isPaused,
  pointerX,
  pointerY,
  disableMotion,
  isMobile,
}: HeroSlideProps) {
  return (
    <motion.div
      aria-hidden={!isActive}
      initial={false}
      animate={{ opacity: isActive ? 1 : 0 }}
      transition={{
        duration: disableMotion ? 0.01 : HERO_TRANSITION_MS / 1000,
        ease: MOTION_EASING.smooth,
      }}
      className="absolute inset-0"
      style={{
        zIndex: isActive ? 1 : 0,
        pointerEvents: 'none',
      }}
    >
      <CinematicBackground
        slide={slide}
        isActive={isActive}
        isFirst={isFirst}
        isPaused={isPaused}
        pointerX={pointerX}
        pointerY={pointerY}
        disableMotion={disableMotion}
        isMobile={isMobile}
      />

      <MotionEnvironment
        slide={slide}
        isActive={isActive}
        isPaused={isPaused}
        pointerX={pointerX}
        pointerY={pointerY}
        disableMotion={disableMotion}
      />
    </motion.div>
  );
}
