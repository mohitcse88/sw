import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Container } from '@/src/components/ui';
import type { HeroSlideConfig } from '@/src/types/hero';
import { cn } from '@/src/utils/cn';
import { SlideProgress } from './SlideProgress';

interface SlideControlsProps {
  slides: HeroSlideConfig[];
  activeIndex: number;
  progress: number;
  isPaused: boolean;
  onSelect: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onTogglePause: () => void;
}

/**
 * Minimal technology-inspired bottom carousel controls.
 * Displays all three scene labels on desktop and compact touch-friendly controls on mobile.
 */
export function SlideControls({
  slides,
  activeIndex,
  progress,
  isPaused,
  onSelect,
  onPrev,
  onNext,
  onTogglePause,
}: SlideControlsProps) {
  const activeSlide = slides[activeIndex];

  return (
    <div className="relative z-30 w-full pb-6 pt-4 md:pb-9">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
          {/* Desktop Scene Label Tabs with Progress Indicators */}
          <div
            role="tablist"
            aria-label="Hero scenes"
            className="hidden md:grid flex-1 max-w-[740px] grid-cols-3 gap-6"
          >
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${idx + 1}: ${slide.sceneLabel}`}
                  onClick={() => onSelect(idx)}
                  className="group flex flex-col gap-2.5 text-left cursor-pointer focus-visible:rounded-[var(--radius-xs)] focus-visible:p-1 focus-visible:-m-1"
                >
                  <SlideProgress
                    progress={isActive ? progress : 0}
                    isActive={isActive}
                    accent={slide.accent}
                  />
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className={cn(
                        'font-mono text-[11px] tabular-nums transition-colors',
                        isActive
                          ? slide.accent === 'amber'
                            ? 'text-[var(--color-accent-amber)]'
                            : 'text-[var(--color-accent-cyan)]'
                          : 'text-white/40 group-hover:text-white/65'
                      )}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={cn(
                        'text-[13px] font-medium whitespace-nowrap truncate transition-colors',
                        isActive
                          ? 'text-[var(--color-text-primary)]'
                          : 'text-white/60 group-hover:text-white/90'
                      )}
                    >
                      {slide.sceneLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile Compact Scene Indicator */}
          <div className="flex flex-col gap-2.5 md:hidden">
            <div className="grid grid-cols-3 gap-2">
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}: ${slide.sceneLabel}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => onSelect(idx)}
                    className="py-2 cursor-pointer"
                  >
                    <SlideProgress
                      progress={isActive ? progress : 0}
                      isActive={isActive}
                      accent={slide.accent}
                    />
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[var(--color-text-primary)]">
                {activeSlide.sceneLabel}
              </span>
              <span className="font-mono text-[var(--color-text-muted)] tabular-nums">
                0{activeIndex + 1} / 0{slides.length}
              </span>
            </div>
          </div>

          {/* Navigation Controls (Prev / Play-Pause / Next) */}
          <div className="flex items-center justify-between md:justify-end gap-2 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-xs)] border border-white/16 bg-[#070B12]/55 text-[var(--color-text-primary)] backdrop-blur-sm transition-[background-color,border-color,color] duration-[var(--duration-micro)] hover:border-[var(--color-accent-cyan-border)] hover:bg-[var(--color-surface-hover)] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onTogglePause}
              aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              aria-pressed={isPaused}
              className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-xs)] border border-white/16 bg-[#070B12]/55 px-3.5 text-xs font-medium text-[var(--color-text-primary)] backdrop-blur-sm transition-[background-color,border-color,color] duration-[var(--duration-micro)] hover:border-[var(--color-accent-cyan-border)] hover:bg-[var(--color-surface-hover)] cursor-pointer whitespace-nowrap"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onNext}
              aria-label="Next slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-xs)] border border-white/16 bg-[#070B12]/55 text-[var(--color-text-primary)] backdrop-blur-sm transition-[background-color,border-color,color] duration-[var(--duration-micro)] hover:border-[var(--color-accent-cyan-border)] hover:bg-[var(--color-surface-hover)] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>
    </div>
  );
}
