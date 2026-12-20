import { Play, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { MOTION_SPECS } from '@/src/constants/tokens';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { Button } from '@/src/components/ui';

/**
 * Interactive preview demonstrating the four Swarnim Inotecs motion duration tiers
 * using compositor-only transform transitions and respecting prefers-reduced-motion.
 */
export function MotionPlayground() {
  const [runCount, setRunCount] = useState(0);
  const [active, setActive] = useState(false);
  const prefersReduced = useReducedMotionPref();

  const triggerPlay = () => {
    setActive(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setRunCount((c) => c + 1);
        setActive(true);
      });
    });
  };

  const reset = () => {
    setActive(false);
  };

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-6 md:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
            Duration & Easing Calibration
          </h3>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            {prefersReduced
              ? 'Reduced motion preference is active on your device; displacements settle immediately.'
              : 'Compositor-only transform curves synchronized across CSS variables, Motion, and future GSAP timelines.'}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Play className="h-3.5 w-3.5" />}
            onClick={triggerPlay}
          >
            Run Transition
          </Button>
          <Button
            variant="icon"
            size="sm"
            aria-label="Reset transition preview"
            onClick={reset}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {MOTION_SPECS.map((spec) => (
          <div key={spec.id} className="space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-3">
                <span className="text-sm font-medium text-[var(--color-text-primary)]">
                  {spec.name}
                </span>
                <span className="font-mono text-xs text-[var(--color-accent-cyan)] tabular-nums">
                  {spec.durationRange}
                </span>
              </div>
              <span className="font-mono text-xs text-[var(--color-text-muted)]">
                {spec.easing}
              </span>
            </div>

            <div className="relative h-8 w-full overflow-hidden rounded-[var(--radius-xs)] border border-[var(--color-border-hairline)] bg-[var(--color-bg-deep-space)]">
              <div
                key={`${spec.id}-${runCount}`}
                className="absolute inset-y-1.5 left-1.5 w-24 rounded-[2px]"
                style={{
                  backgroundColor:
                    spec.id === 'scene'
                      ? 'var(--color-accent-amber)'
                      : spec.id === 'reveal'
                        ? 'var(--color-accent-gold)'
                        : 'var(--color-accent-cyan)',
                  transform: active ? 'translateX(calc(min(68vw, 820px) - 7rem))' : 'translateX(0px)',
                  transitionProperty: 'transform',
                  transitionDuration: prefersReduced ? '1ms' : `${spec.durationMs}ms`,
                  transitionTimingFunction: spec.easing,
                }}
              />
            </div>

            <p className="text-xs text-[var(--color-text-muted)]">{spec.usage}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
