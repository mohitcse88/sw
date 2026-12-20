export type StudioModelId = 'drone' | 'robot' | 'electronics';

export type CameraPresetId = 'perspective' | 'front' | 'side' | 'top';

export interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export interface StudioComponentSpec {
  id: string;
  name: string;
  category: string;
  description: string;
  /** Anchor position relative to the model root at exploded = 0 */
  anchor: [number, number, number];
  /** Offset delta added to anchor when exploded = 1 */
  explodeOffset?: [number, number, number];
  /** Optional focused camera offset when user selects "Focus" or clicks hotspot */
  focusOffset?: [number, number, number];
}

export interface DemoOption {
  id: string;
  label: string;
  description: string;
}

export interface StudioModelDefinition {
  id: StudioModelId;
  name: string;
  shortLabel: string;
  category: string;
  disclaimer: string;
  overview: string;
  instructions: string;
  supportsExplodedView: boolean;
  explodeLabel?: string;
  supportsHotspots: boolean;
  demoOptions: readonly DemoOption[];
  cameraPresets: readonly CameraPreset[];
  components: readonly StudioComponentSpec[];
  fallbackImage: string;
  fallbackAlt: string;
  minDistance: number;
  maxDistance: number;
}
