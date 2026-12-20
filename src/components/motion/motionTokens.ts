/**
 * Global Motion Design System tokens (seconds for Framer Motion parity).
 * Strictly compositor-friendly (transform, opacity, clip-path).
 *
 * Timing bands:
 * - Micro-interactions: 150–250ms
 * - Button transitions: 200–300ms
 * - Information panels: 250–400ms
 * - Section entrances: 400–700ms
 * - Page transitions: 300–500ms
 * - Cinematic scene transitions: 800–1200ms
 */
export const MOTION_EASING = {
  standard: [0.16, 1, 0.3, 1] as const,
  smooth: [0.22, 1, 0.36, 1] as const,
  exit: [0.4, 0, 1, 1] as const,
  cinematic: [0.25, 0.1, 0.25, 1] as const,
};

export const MOTION_DURATION = {
  micro: 0.2,
  button: 0.24,
  panel: 0.34,
  component: 0.34,
  pageEnter: 0.36,
  pageExit: 0.22,
  reveal: 0.56,
  scene: 0.96,
} as const;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 'some' as const,
};
