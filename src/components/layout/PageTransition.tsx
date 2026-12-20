import { AnimatePresence, motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { MOTION_DURATION, MOTION_EASING } from '@/src/components/motion/motionTokens';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

interface PageTransitionProps {
  routeKey: string;
  children: ReactNode;
}

/**
 * Coordinated global route transition container (360ms enter / 220ms exit).
 * Animates only compositor properties (opacity, transform) and respects reduced motion.
 */
export function PageTransition({ routeKey, children }: PageTransitionProps) {
  const prefersReduced = useReducedMotionPref();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={routeKey}
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: {
            duration: prefersReduced ? 0.01 : MOTION_DURATION.pageEnter,
            ease: MOTION_EASING.smooth,
          },
        }}
        exit={
          prefersReduced
            ? { opacity: 1 }
            : {
                opacity: 0,
                y: -8,
                transition: {
                  duration: MOTION_DURATION.pageExit,
                  ease: MOTION_EASING.exit,
                },
              }
        }
        className="flex flex-1 flex-col"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
