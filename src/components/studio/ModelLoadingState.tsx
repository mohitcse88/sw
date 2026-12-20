import { Loader2 } from 'lucide-react';

interface ModelLoadingStateProps {
  modelName?: string;
}

export function ModelLoadingState({ modelName }: ModelLoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex h-full min-h-[380px] w-full flex-col items-center justify-center bg-[#070B12] px-6 text-center"
    >
      <Loader2
        className="h-7 w-7 animate-spin text-[var(--color-accent-cyan)]"
        aria-hidden="true"
      />
      <p className="mt-4 text-sm font-medium text-[var(--color-text-primary)]">
        Preparing Interactive 3D Studio
      </p>
      {modelName && (
        <p className="mt-1 text-xs text-[var(--color-text-muted)]">
          Loading {modelName}
        </p>
      )}
    </div>
  );
}
