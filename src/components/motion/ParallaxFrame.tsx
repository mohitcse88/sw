import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offsetPx?: number;
}

/**
 * Scroll-linked vertical parallax container ready for cinematic media frames
 * in upcoming phases. Automatically disables displacement under reduced motion.
 */
export function ParallaxFrame({ children, className, offsetPx = 28 }: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [-offsetPx, offsetPx]
  );

  return (
    <div ref={containerRef} className={className}>
      <motion.div style={{ y }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
