import { cn } from '@/src/utils/cn';

interface BackgroundLightProps {
  tone?: 'cyan' | 'gold' | 'amber' | 'navy';
  position?: 'top-left' | 'top-right' | 'center' | 'bottom-right';
  className?: string;
}

const toneGradients = {
  cyan: 'rgba(122, 216, 243, 0.12)',
  gold: 'rgba(212, 175, 103, 0.10)',
  amber: 'rgba(244, 207, 147, 0.11)',
  navy: 'rgba(16, 35, 51, 0.55)',
};

const positionStyles = {
  'top-left': 'top-[-120px] left-[-140px]',
  'top-right': 'top-[-100px] right-[-160px]',
  center: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
  'bottom-right': 'bottom-[-120px] right-[-140px]',
};

/**
 * Restrained architectural ambient light pool providing subtle atmospheric depth
 * without overwhelming text legibility or introducing neon glare.
 */
export function BackgroundLight({
  tone = 'cyan',
  position = 'top-right',
  className,
}: BackgroundLightProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute h-[420px] w-[560px] rounded-full blur-[96px]',
        positionStyles[position],
        className
      )}
      style={{
        background: `radial-gradient(circle, ${toneGradients[tone]} 0%, transparent 70%)`,
      }}
    />
  );
}
