import { motion, useScroll, useSpring } from 'framer-motion';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Razor-thin atmospheric scroll progress rule pinned to the top viewport edge.
 * Strictly transform-based (scaleX) and disabled under reduced motion.
 */
export function ScrollProgressRule() {
  const prefersReduced = useReducedMotionPref();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[2px] bg-gradient-to-r from-[var(--color-accent-cyan)] via-[#9AE2F7] to-[var(--color-accent-gold)] opacity-80"
    />
  );
}
