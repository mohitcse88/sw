import { cn } from '@/src/utils/cn';

interface SlideProgressProps {
  progress: number; // 0 to 1
  isActive: boolean;
  accent: 'cyan' | 'amber' | 'gold';
}

/**
 * Refined hairline progress bar representing the active scene's remaining dwell time.
 */
export function SlideProgress({ progress, isActive, accent }: SlideProgressProps) {
  const fillColor =
    accent === 'amber'
      ? 'bg-[var(--color-accent-amber)]'
      : accent === 'gold'
        ? 'bg-[var(--color-accent-gold)]'
        : 'bg-[var(--color-accent-cyan)]';

  return (
    <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/16">
      <div
        className={cn(
          'absolute inset-y-0 left-0 origin-left transition-[opacity] duration-300',
          fillColor,
          isActive ? 'opacity-100' : 'opacity-0'
        )}
        style={{
          width: '100%',
          transform: `scaleX(${isActive ? Math.max(0, Math.min(1, progress)) : 0})`,
        }}
      />
    </div>
  );
}
