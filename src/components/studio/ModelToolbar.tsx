import {
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useState } from 'react';
import type { CameraPresetId, StudioModelDefinition } from '@/src/types/studio';
import { cn } from '@/src/utils/cn';

interface ModelToolbarProps {
  model: StudioModelDefinition;
  activePresetId: CameraPresetId;
  autoRotate: boolean;
  showHotspots: boolean;
  exploded: number;
  demoMode: string;
  isFullscreen: boolean;
  fullscreenSupported: boolean;
  reducedMotion: boolean;
  onSelectPreset: (id: CameraPresetId) => void;
  onToggleAutoRotate: () => void;
  onToggleHotspots: () => void;
  onExplodeChange: (value: number) => void;
  onDemoModeChange: (mode: string) => void;
  onReset: () => void;
  onToggleFullscreen: () => void;
}

/**
 * Compact collapsible toolbar placed cleanly beneath the 3D canvas
 * so the central viewport remains 100% unobstructed. Shows only functional controls
 * supported by the selected model.
 */
export function ModelToolbar({
  model,
  activePresetId,
  autoRotate,
  showHotspots,
  exploded,
  demoMode,
  isFullscreen,
  fullscreenSupported,
  reducedMotion,
  onSelectPreset,
  onToggleAutoRotate,
  onToggleHotspots,
  onExplodeChange,
  onDemoModeChange,
  onReset,
  onToggleFullscreen,
}: ModelToolbarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="border-t border-[var(--color-border-subtle)] bg-[#090E18]">
      {/* Minimal Header / Collapse Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-5">
        <div className="flex flex-wrap items-center gap-1.5">
          {model.cameraPresets.map((preset) => {
            const isSelected = preset.id === activePresetId;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset(preset.id)}
                aria-pressed={isSelected}
                className={cn(
                  'cursor-pointer whitespace-nowrap rounded-[var(--radius-xs)] px-2.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]',
                  isSelected
                    ? 'bg-[var(--color-accent-cyan)]/16 text-[var(--color-accent-cyan)] border border-[var(--color-accent-cyan)]/45'
                    : 'border border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)]'
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleAutoRotate}
            disabled={reducedMotion}
            title={reducedMotion ? 'Paused by reduced motion preference' : 'Toggle auto-rotation'}
            aria-label={autoRotate ? 'Pause auto rotation' : 'Play auto rotation'}
            aria-pressed={autoRotate}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-xs)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)] disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]"
          >
            {autoRotate && !reducedMotion ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          {model.supportsHotspots && (
            <button
              type="button"
              onClick={onToggleHotspots}
              title={showHotspots ? 'Hide component markers' : 'Show component markers'}
              aria-label={showHotspots ? 'Hide hotspots' : 'Show hotspots'}
              aria-pressed={showHotspots}
              className={cn(
                'inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-xs)] border transition-colors focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]',
                showHotspots
                  ? 'border-[var(--color-accent-cyan)]/45 bg-[var(--color-accent-cyan)]/14 text-[var(--color-accent-cyan)]'
                  : 'border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
              )}
            >
              {showHotspots ? (
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onReset}
            title="Reset camera, pose, and exploded view"
            aria-label="Reset view"
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--radius-xs)] border border-[var(--color-border-subtle)] px-2.5 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          {fullscreenSupported && (
            <button
              type="button"
              onClick={onToggleFullscreen}
              title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-xs)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-expanded={!collapsed}
            aria-label={collapsed ? 'Show studio controls' : 'Hide studio controls'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-xs)] border border-[var(--color-border-subtle)] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]"
          >
            {collapsed ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Exploded View & Conceptual Demonstration Controls */}
      {!collapsed && (
        <div className="flex flex-col gap-4 border-t border-[var(--color-border-subtle)] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          {/* Exploded View Slider (only shown for models supporting separation) */}
          {model.supportsExplodedView ? (
            <label className="flex flex-1 flex-col gap-1.5 sm:max-w-[260px]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[var(--color-text-secondary)]">
                  {model.explodeLabel ?? 'Exploded View'}
                </span>
                <span className="font-mono tabular-nums text-[var(--color-accent-cyan)]">
                  {Math.round(exploded * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(exploded * 100)}
                onChange={(e) => onExplodeChange(Number(e.target.value) / 100)}
                aria-label={`${model.explodeLabel ?? 'Exploded View'} percentage`}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--color-border-strong)] accent-[#7AD8F3]"
              />
            </label>
          ) : (
            <p className="text-xs text-[var(--color-text-muted)]">
              Articulated pose inspection active
            </p>
          )}

          {/* Model-Specific Conceptual Demonstration Mode */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
              Demo:
            </span>
            {model.demoOptions.map((option) => {
              const isSelected = option.id === demoMode;
              const disabled = reducedMotion && option.id !== model.demoOptions[0].id;
              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => onDemoModeChange(option.id)}
                  title={disabled ? 'Disabled by reduced motion preference' : option.description}
                  aria-pressed={isSelected}
                  className={cn(
                    'cursor-pointer whitespace-nowrap rounded-[var(--radius-xs)] border px-2.5 py-1 text-xs font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]',
                    isSelected
                      ? 'border-[var(--color-accent-gold)]/55 bg-[var(--color-accent-gold)]/15 text-[var(--color-accent-gold)]'
                      : 'border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
