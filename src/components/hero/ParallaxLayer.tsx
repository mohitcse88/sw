import { motion, type MotionValue, useTransform } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/src/utils/cn';

interface ParallaxLayerProps {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  depthPx?: number;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Restrained pointer-based depth offset layer.
 * Uses only compositor transform translations and never rotates or distorts subjects.
 */
export function ParallaxLayer({
  pointerX,
  pointerY,
  depthPx = 10,
  disabled = false,
  className,
  children,
}: ParallaxLayerProps) {
  const x = useTransform(pointerX, [-1, 1], disabled ? [0, 0] : [-depthPx, depthPx]);
  const y = useTransform(pointerY, [-1, 1], disabled ? [0, 0] : [-depthPx * 0.6, depthPx * 0.6]);

  return (
    <motion.div
      style={{ x, y }}
      className={cn('pointer-events-none will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
}
