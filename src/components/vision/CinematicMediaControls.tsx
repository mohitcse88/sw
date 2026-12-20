import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { cn } from '@/src/utils/cn';

interface CinematicMediaControlsProps {
  hasStarted: boolean;
  isPlaying: boolean;
  isComplete: boolean;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onReplay: () => void;
  onSkip: () => void;
  className?: string;
}

/**
 * Plain-language accessible playback controls for the conceptual launch sequence.
 */
export function CinematicMediaControls({
  hasStarted,
  isPlaying,
  isComplete,
  onStart,
  onPause,
  onResume,
  onReplay,
  onSkip,
  className,
}: CinematicMediaControlsProps) {
  return (
    <div
      className={cn('flex flex-wrap items-center gap-2.5', className)}
      role="group"
      aria-label="Sequence playback controls"
    >
      {!hasStarted ? (
        <button
          type="button"
          onClick={onStart}
          className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-[var(--radius-sm)] bg-[#E5A94C] px-5 py-2.5 text-sm font-semibold text-[#0B0E14] transition-colors hover:bg-[#F0B962] active:scale-[0.985] cursor-pointer"
        >
          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          Start Experience
        </button>
      ) : isComplete ? (
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-[var(--radius-sm)] bg-[#E5A94C] px-5 py-2.5 text-sm font-semibold text-[#0B0E14] transition-colors hover:bg-[#F0B962] active:scale-[0.985] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Replay
        </button>
      ) : isPlaying ? (
        <button
          type="button"
          onClick={onPause}
          className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-[var(--radius-sm)] border border-white/25 bg-[#0A0F18]/85 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#E5A94C]/60 hover:bg-[#121A28] cursor-pointer"
        >
          <Pause className="h-4 w-4" aria-hidden="true" />
          Pause
        </button>
      ) : (
        <button
          type="button"
          onClick={onResume}
          className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-[var(--radius-sm)] bg-[#E5A94C] px-5 py-2.5 text-sm font-semibold text-[#0B0E14] transition-colors hover:bg-[#F0B962] active:scale-[0.985] cursor-pointer"
        >
          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          Resume
        </button>
      )}

      {hasStarted && !isComplete && (
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-[var(--radius-sm)] border border-white/20 bg-[#0A0F18]/75 px-4 py-2.5 text-sm font-medium text-white/90 transition-colors hover:border-white/40 hover:text-white cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Replay
        </button>
      )}

      <button
        type="button"
        onClick={onSkip}
        className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-[var(--radius-sm)] border border-transparent px-3 py-2.5 text-sm font-medium text-white/75 transition-colors hover:text-white cursor-pointer"
      >
        Skip to Next Section
        <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
