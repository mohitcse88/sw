import { cn } from '@/src/utils/cn';
import type { SceneHostProps } from './types';

/**
 * Architectural mount host reserved for future Three.js / React Three Fiber scenes.
 * In Phase 1, intentionally renders a calm low-overhead layered atmospheric frame
 * without initializing WebGL contexts.
 */
export function SceneHost({
  sceneId,
  ariaLabel,
  className,
  interactive = false,
  quality = 'balanced',
}: SceneHostProps) {
  return (
    <div
      data-scene-host={sceneId}
      data-quality-tier={quality}
      data-interactive={interactive ? 'true' : 'false'}
      role="region"
      aria-label={ariaLabel}
      className={cn(
        'relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 42%, rgba(16, 35, 51, 0.9), rgba(7, 11, 18, 0.98) 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="relative flex h-full min-h-[192px] flex-col items-center justify-center p-8 text-center">
        <p className="font-mono text-xs tracking-wider text-[var(--color-accent-cyan)]">
          SceneHost · {sceneId}
        </p>
        <p className="mt-2 max-w-sm text-sm text-[var(--color-text-secondary)]">
          Reserved viewport mount for future WebGL / React Three Fiber scene integration with reduced-motion fallback.
        </p>
      </div>
    </div>
  );
}
