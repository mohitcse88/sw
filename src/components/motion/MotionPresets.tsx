import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { MOTION_DURATION, MOTION_EASING, MOTION_VIEWPORT } from './motionTokens';

interface MaskRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left';
}

/**
 * Editorial mask-based reveal for imagery and feature panels.
 * Uses GPU-composited clip-path + subtle scale settling with reduced-motion fallback.
 */
export function MaskReveal({
  children,
  className,
  delay = 0,
  direction = 'up',
}: MaskRevealProps) {
  const prefersReduced = useReducedMotionPref();

  const hiddenClip =
    direction === 'left'
      ? 'inset(0% 100% 0% 0%)'
      : 'inset(10% 0% 0% 0%)';

  return (
    <motion.div
      className={className}
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { clipPath: hiddenClip, opacity: 0.35, scale: 1.025 }
      }
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 }}
      viewport={MOTION_VIEWPORT}
      transition={{
        duration: prefersReduced ? 0.01 : MOTION_DURATION.scene * 0.78,
        delay: prefersReduced ? 0 : delay,
        ease: MOTION_EASING.smooth,
      }}
    >
      {children}
    </motion.div>
  );
}

interface ScaleRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Restrained scale-and-opacity reveal suited for showcase panels and diagrams.
 */
export function ScaleReveal({ children, className, delay = 0 }: ScaleRevealProps) {
  const prefersReduced = useReducedMotionPref();

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.965, y: 12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{
        duration: prefersReduced ? 0.01 : MOTION_DURATION.reveal,
        delay: prefersReduced ? 0 : delay,
        ease: MOTION_EASING.standard,
      }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  staggerSec?: number;
}

export function StaggerGroup({
  children,
  className,
  staggerSec = 0.06,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotionPref();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReduced ? 0 : staggerSec,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotionPref();

  return (
    <motion.div
      className={className}
      variants={{
        hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: prefersReduced ? 0.01 : MOTION_DURATION.reveal,
            ease: MOTION_EASING.smooth,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
