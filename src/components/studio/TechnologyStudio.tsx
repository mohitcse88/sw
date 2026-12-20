import { ArrowRight } from 'lucide-react';
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, SectionHeading } from '@/src/components/ui';
import {
  getStudioModelById,
  STUDIO_INTRO_CONTENT,
  STUDIO_MODELS,
} from '@/src/constants/technologyStudio';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import type { CameraPresetId, StudioModelId } from '@/src/types/studio';
import { ComponentInformationPanel } from './ComponentInformationPanel';
import { ModelLoadingState } from './ModelLoadingState';
import { ModelSelector } from './ModelSelector';
import { ModelToolbar } from './ModelToolbar';

const LazyModelViewer = lazy(() => import('./ModelViewer'));

/**
 * Complete Interactive 3D Technology Studio (#technology-studio).
 * Lazy-loads the R3F/Three.js viewer, manages model selection, camera presets,
 * exploded views, demonstration modes, hotspots, and fullscreen safely.
 */
export function TechnologyStudio() {
  const { navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();
  const studioContainerRef = useRef<HTMLDivElement>(null);

  const [activeModelId, setActiveModelId] = useState<StudioModelId>('drone');
  const [activePresetId, setActivePresetId] = useState<CameraPresetId>('perspective');
  const [transitionTrigger, setTransitionTrigger] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [showHotspots, setShowHotspots] = useState(true);
  const [exploded, setExploded] = useState(0);
  const [demoMode, setDemoMode] = useState<string>('idle');
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeModel = getStudioModelById(activeModelId);
  const activePreset =
    activeModel.cameraPresets.find((p) => p.id === activePresetId) ??
    activeModel.cameraPresets[0];

  const fullscreenSupported =
    typeof document !== 'undefined' && Boolean(document.fullscreenEnabled);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleModelChange = useCallback((id: StudioModelId) => {
    const nextModel = getStudioModelById(id);
    setActiveModelId(id);
    setActivePresetId('perspective');
    setTransitionTrigger((n) => n + 1);
    setExploded(0);
    setSelectedComponentId(null);
    setDemoMode(nextModel.demoOptions[0].id);
  }, []);

  const handleSelectPreset = useCallback((id: CameraPresetId) => {
    setActivePresetId(id);
    setTransitionTrigger((n) => n + 1);
  }, []);

  const handleReset = useCallback(() => {
    setActivePresetId('perspective');
    setTransitionTrigger((n) => n + 1);
    setExploded(0);
    setSelectedComponentId(null);
    setDemoMode(activeModel.demoOptions[0].id);
    setAutoRotate(!prefersReduced);
  }, [activeModel.demoOptions, prefersReduced]);

  const handleToggleFullscreen = useCallback(() => {
    const el = studioContainerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      void el.requestFullscreen().catch(() => {});
    }
  }, []);

  return (
    <section
      id="technology-studio"
      aria-label="Interactive 3D Technology Studio"
      className="relative scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[#060A11] py-20 md:py-28"
    >
      <Container>
        {/* Studio Header & Model Switcher */}
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              kicker={STUDIO_INTRO_CONTENT.eyebrow}
              title={STUDIO_INTRO_CONTENT.title}
              description={STUDIO_INTRO_CONTENT.description}
              accent="cyan"
            />
          </Reveal>

          <Reveal delay={0.08} className="shrink-0">
            <ModelSelector
              models={STUDIO_MODELS}
              activeModelId={activeModelId}
              onSelect={handleModelChange}
            />
          </Reveal>
        </div>

        {/* Interactive Exhibition Frame (68% Canvas / 32% Information Panel on desktop) */}
        <div
          ref={studioContainerRef}
          className="mt-10 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[#070B12] shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Main 3D Viewport + Clean Bottom Control Dock */}
            <div className="flex flex-col lg:col-span-8">
              <div className="relative flex-1">
                <Suspense fallback={<ModelLoadingState modelName={activeModel.name} />}>
                  <LazyModelViewer
                    model={activeModel}
                    activePreset={activePreset}
                    transitionTrigger={transitionTrigger}
                    autoRotate={autoRotate}
                    showHotspots={showHotspots}
                    exploded={exploded}
                    demoMode={demoMode}
                    selectedComponentId={selectedComponentId}
                    reducedMotion={prefersReduced}
                    onSelectComponent={(id) =>
                      setSelectedComponentId((prev) => (prev === id ? null : id))
                    }
                    onUserInteractStart={() => setAutoRotate(false)}
                  />
                </Suspense>
              </div>

              <ModelToolbar
                model={activeModel}
                activePresetId={activePresetId}
                autoRotate={autoRotate}
                showHotspots={showHotspots}
                exploded={exploded}
                demoMode={demoMode}
                isFullscreen={isFullscreen}
                fullscreenSupported={fullscreenSupported}
                reducedMotion={prefersReduced}
                onSelectPreset={handleSelectPreset}
                onToggleAutoRotate={() => setAutoRotate((v) => !v)}
                onToggleHotspots={() => setShowHotspots((v) => !v)}
                onExplodeChange={setExploded}
                onDemoModeChange={(nextMode) => {
                  setDemoMode(nextMode);
                  if (nextMode !== activeModel.demoOptions[0].id && exploded > 0.05) {
                    setExploded(0);
                  }
                }}
                onReset={handleReset}
                onToggleFullscreen={handleToggleFullscreen}
              />
            </div>

            {/* Contextual Information Panel & Accessible Component List */}
            <div className="lg:col-span-4">
              <ComponentInformationPanel
                model={activeModel}
                selectedComponentId={selectedComponentId}
                onSelectComponent={setSelectedComponentId}
              />
            </div>
          </div>
        </div>

        {/* Studio Closing Statement & Navigation CTAs */}
        <Reveal delay={0.1} className="mt-14 flex flex-col items-center text-center">
          <h3 className="max-w-2xl text-2xl font-medium tracking-[-0.02em] text-[var(--color-text-primary)] md:text-[1.85rem]">
            {STUDIO_INTRO_CONTENT.closingHeading}
          </h3>
          <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[var(--color-text-secondary)]">
            {STUDIO_INTRO_CONTENT.closingDescription}
          </p>

          <div className="mt-7 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <Button
              variant="primary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate('/academy')}
            >
              Explore Swarnim Academy
            </Button>
            <Button
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate('/projects')}
            >
              Discover Technology Projects
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
