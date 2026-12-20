import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';
import { MOTION_DURATION, MOTION_EASING } from './motionTokens';

interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Root motion configuration enforcing user prefers-reduced-motion compliance
 * and unified brand easing across the entire application.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{
        duration: MOTION_DURATION.component,
        ease: MOTION_EASING.standard,
      }}
    >
      {children}
    </MotionConfig>
  );
}
