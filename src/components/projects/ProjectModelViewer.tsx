import { Box, Eye, EyeOff, RotateCcw, X } from 'lucide-react';
import { lazy, Suspense, useMemo, useState } from 'react';
import { ModelLoadingState } from '@/src/components/studio/ModelLoadingState';
import { Button } from '@/src/components/ui';
import { getStudioModelById } from '@/src/constants/technologyStudio';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import type { StudioModelId } from '@/src/types/studio';

const LazyModelViewer = lazy(() => import('@/src/components/studio/ModelViewer'));

interface ProjectModelViewerProps {
  modelId: StudioModelId;
  projectTitle: string;
}

/**
 * On-demand wrapper around the Phase 11 Interactive 3D Technology Studio viewer.
 * Shows a lightweight static preview card first so WebGL initializes only when requested.
 */
export function ProjectModelViewer({ modelId, projectTitle }: ProjectModelViewerProps) {
  const model = useMemo(() => getStudioModelById(modelId), [modelId]);
  const reducedMotion = useReducedMotionPref();

  const [launched, setLaunched] = useState(false);
  const [presetIndex, setPresetIndex] = useState(0);
  const [transitionTrigger, setTransitionTrigger] = useState(0);
  const [autoRotate, setAutoRotate] = useState(!reducedMotion);
  const [showHotspots, setShowHotspots] = useState(true);
  const [exploded, setExploded] = useState(0);
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);

  const selectedComponent = model.components.find((c) => c.id === selectedComponentId) ?? null;

  const handleResetView = () => {
    setPresetIndex(0);
    setExploded(0);
    setSelectedComponentId(null);
    setTransitionTrigger((n) => n + 1);
  };

  return (
    <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[#070B12]">
      {/* Solid header bar — never uses backdrop-blur over WebGL */}
      <div className="flex flex-col gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-medium tracking-[0.16em] text-[var(--color-accent-cyan)] uppercase">
            Interactive 3D Preview
          </p>
          <h3 className="mt-1 font-display text-base font-semibold text-[var(--color-text-primary)]">
            {model.name}
          </h3>
        </div>

        {launched && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowHotspots((v) => !v)}
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-[var(--radius-xs)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] px-3 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)] cursor-pointer"
            >
              {showHotspots ? (
                <Eye className="h-3.5 w-3.5 text-[var(--color-accent-cyan)]" aria-hidden="true" />
              ) : (
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              Labels
            </button>
            <button
              type="button"
              onClick={handleResetView}
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-[var(--radius-xs)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] px-3 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset View
            </button>
            <button
              type="button"
              onClick={() => setLaunched(false)}
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-[var(--radius-xs)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] px-3 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Close 3D
            </button>
          </div>
        )}
      </div>

      {!launched ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
          <img
            src={model.fallbackImage}
            alt={model.fallbackAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-75"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#04070D]/95 via-[#04070D]/55 to-[#04070D]/35"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-accent-cyan-border)] bg-[#04070D]/90 text-[var(--color-accent-cyan)]">
              <Box className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--color-text-primary)] sm:text-base">
              Inspect the conceptual subsystem architecture for <span className="font-semibold">{projectTitle}</span> in real-time 3D.
            </p>
            <p className="mt-1.5 max-w-md text-xs text-[var(--color-text-secondary)]">
              Loads the interactive WebGL viewer only when you choose to launch it.
            </p>
            <Button
              variant="primary"
              size="lg"
              className="mt-6"
              leftIcon={<Box className="h-4 w-4" aria-hidden="true" />}
              onClick={() => setLaunched(true)}
            >
              Launch Interactive 3D Preview
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="relative lg:col-span-8">
            <Suspense fallback={<ModelLoadingState modelName={model.name} />}>
              <LazyModelViewer
                model={model}
                activePreset={model.cameraPresets[presetIndex] ?? model.cameraPresets[0]}
                transitionTrigger={transitionTrigger}
                autoRotate={autoRotate}
                showHotspots={showHotspots}
                exploded={exploded}
                demoMode={model.demoOptions[0]?.id ?? 'idle'}
                selectedComponentId={selectedComponentId}
                reducedMotion={reducedMotion}
                onSelectComponent={(id) => setSelectedComponentId(id)}
                onUserInteractStart={() => setAutoRotate(false)}
              />
            </Suspense>
          </div>

          <aside className="flex flex-col justify-between border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-5 lg:col-span-4 lg:border-t-0 lg:border-l">
            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
                Camera View
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {model.cameraPresets.map((preset, idx) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setPresetIndex(idx);
                      setTransitionTrigger((n) => n + 1);
                    }}
                    className={`rounded-[var(--radius-xs)] border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      presetIndex === idx
                        ? 'border-[var(--color-accent-cyan-border)] bg-[var(--color-accent-cyan-muted)] text-[var(--color-accent-cyan)]'
                        : 'border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {model.supportsExplodedView && (
                <div className="mt-5 border-t border-[var(--color-border-subtle)] pt-4">
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="project-3d-explode-slider"
                      className="font-medium text-[var(--color-text-secondary)]"
                    >
                      {model.explodeLabel ?? 'Exploded View'}
                    </label>
                    <span className="font-mono tabular-nums text-[var(--color-accent-cyan)]">
                      {Math.round(exploded * 100)}%
                    </span>
                  </div>
                  <input
                    id="project-3d-explode-slider"
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={exploded}
                    onChange={(event) => setExploded(Number(event.target.value))}
                    className="mt-2 w-full accent-[var(--color-accent-cyan)] cursor-pointer"
                  />
                </div>
              )}

              <div className="mt-5 border-t border-[var(--color-border-subtle)] pt-4">
                <p className="text-[11px] font-medium tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
                  Subsystem Inspector
                </p>
                {selectedComponent ? (
                  <div className="mt-2.5">
                    <p className="text-[11px] font-medium text-[var(--color-accent-cyan)]">
                      {selectedComponent.category}
                    </p>
                    <h4 className="mt-1 font-display text-sm font-semibold text-[var(--color-text-primary)]">
                      {selectedComponent.name}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      {selectedComponent.description}
                    </p>
                  </div>
                ) : (
                  <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    Select a numbered marker inside the 3D viewport to inspect its conceptual role.
                  </p>
                )}
              </div>
            </div>

            <p className="mt-5 border-t border-[var(--color-border-subtle)] pt-3 text-[11px] leading-relaxed text-[var(--color-text-muted)]">
              {model.disclaimer}
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
