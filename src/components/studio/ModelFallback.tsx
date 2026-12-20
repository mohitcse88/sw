import { ImageOverlay } from '@/src/components/ui';
import type { StudioModelDefinition } from '@/src/types/studio';

interface ModelFallbackProps {
  model: StudioModelDefinition;
  reason?: string;
}

/**
 * Polished static preview fallback shown whenever WebGL is unavailable,
 * encounters a context loss, or fails initialization.
 */
export function ModelFallback({ model, reason }: ModelFallbackProps) {
  return (
    <div className="flex h-full min-h-[380px] w-full flex-col justify-between bg-[#070B12] p-5 sm:p-6">
      <div className="overflow-hidden rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)]">
        <ImageOverlay
          src={model.fallbackImage}
          alt={model.fallbackAlt}
          aspectRatio="16/9"
          treatment="subtle-vignette"
          className="rounded-none border-0"
        />
      </div>

      <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-medium text-[var(--color-text-primary)]">
          {reason ?? 'Interactive WebGL preview unavailable on this device — showing static studio view.'}
        </p>
        <p className="text-[11px] text-[var(--color-text-muted)]">
          All component explanations remain accessible in the adjacent panel.
        </p>
      </div>
    </div>
  );
}
