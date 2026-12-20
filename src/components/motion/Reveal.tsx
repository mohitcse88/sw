import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { MOTION_DURATION, MOTION_EASING, MOTION_VIEWPORT } from './motionTokens';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  duration?: number;
}

/**
 * Controlled content reveal using compositor-only transform + opacity.
 * Keeps initial offset restrained so content stays legible and refined.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  yOffset = 18,
  duration = MOTION_DURATION.reveal,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{
        duration,
        delay,
        ease: MOTION_EASING.smooth,
      }}
    >
      {children}
    </motion.div>
  );
}
