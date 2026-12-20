import { Canvas } from '@react-three/fiber';
import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import type { CameraPreset, StudioModelDefinition } from '@/src/types/studio';
import { CameraController } from './CameraController';
import { ComponentHotspots } from './ComponentHotspots';
import { ModelFallback } from './ModelFallback';
import { ModelLoadingState } from './ModelLoadingState';
import { DroneModel } from './models/DroneModel';
import { ElectronicsModel } from './models/ElectronicsModel';
import { RobotModel } from './models/RobotModel';
import { SceneLighting } from './SceneLighting';
import { detectSoftwareWebGL, isWebGLAvailable } from './webglUtils';

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export interface ModelViewerProps {
  model: StudioModelDefinition;
  activePreset: CameraPreset;
  transitionTrigger: number;
  autoRotate: boolean;
  showHotspots: boolean;
  exploded: number;
  demoMode: string;
  selectedComponentId: string | null;
  reducedMotion: boolean;
  onSelectComponent: (id: string) => void;
  onUserInteractStart?: () => void;
}

/**
 * Lazy-loaded React Three Fiber viewport with ErrorBoundary, WebGL fallback,
 * context-loss recovery, adaptive DPR, and offscreen/hidden-tab frame pausing.
 */
export default function ModelViewer({
  model,
  activePreset,
  transitionTrigger,
  autoRotate,
  showHotspots,
  exploded,
  demoMode,
  selectedComponentId,
  reducedMotion,
  onSelectComponent,
  onUserInteractStart,
}: ModelViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [contextLost, setContextLost] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  const webglSupported = isWebGLAvailable();
  const isSoftwareGl = detectSoftwareWebGL();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  if (!webglSupported) {
    return <ModelFallback model={model} />;
  }

  if (contextLost) {
    return (
      <ModelFallback
        model={model}
        reason="Graphics context was interrupted — displaying static preview safely."
      />
    );
  }

  const frameloop = isVisible && tabVisible ? 'always' : 'demand';

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[540px] touch-none select-none bg-[#070B12]"
    >
      <CanvasErrorBoundary fallback={<ModelFallback model={model} />}>
        <Suspense fallback={<ModelLoadingState modelName={model.name} />}>
          <Canvas
            frameloop={frameloop}
            shadows={!isSoftwareGl}
            dpr={isSoftwareGl ? 1 : [1, 2]}
            camera={{
              position: model.cameraPresets[0].position,
              fov: 38,
              near: 0.1,
              far: 45,
            }}
            gl={{
              antialias: !isSoftwareGl,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.12,
            }}
            onCreated={({ gl }) => {
              gl.outputColorSpace = THREE.SRGBColorSpace;
              const canvas = gl.domElement;
              const handleLost = (e: Event) => {
                e.preventDefault();
                setContextLost(true);
              };
              const handleRestored = () => {
                setContextLost(false);
              };
              canvas.addEventListener('webglcontextlost', handleLost, false);
              canvas.addEventListener('webglcontextrestored', handleRestored, false);
            }}
          >
            <SceneLighting isSoftwareGl={isSoftwareGl} />

            <CameraController
              activePreset={activePreset}
              transitionTrigger={transitionTrigger}
              autoRotate={autoRotate && !reducedMotion && isVisible && tabVisible}
              isSoftwareGl={isSoftwareGl}
              minDistance={model.minDistance}
              maxDistance={model.maxDistance}
              onUserInteractStart={onUserInteractStart}
            />

            {model.id === 'drone' && (
              <DroneModel
                exploded={exploded}
                selectedComponentId={selectedComponentId}
                demoMode={demoMode}
                reducedMotion={reducedMotion}
                onSelectComponent={onSelectComponent}
              />
            )}

            {model.id === 'robot' && (
              <RobotModel
                selectedComponentId={selectedComponentId}
                demoMode={demoMode}
                reducedMotion={reducedMotion}
                onSelectComponent={onSelectComponent}
              />
            )}

            {model.id === 'electronics' && (
              <ElectronicsModel
                exploded={exploded}
                selectedComponentId={selectedComponentId}
                demoMode={demoMode}
                reducedMotion={reducedMotion}
                onSelectComponent={onSelectComponent}
              />
            )}

            <ComponentHotspots
              components={model.components}
              selectedComponentId={selectedComponentId}
              exploded={model.supportsExplodedView ? exploded : 0}
              visible={showHotspots}
              onSelect={onSelectComponent}
            />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
}
