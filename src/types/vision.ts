import type { RoutePath } from '@/src/types/brand';

export interface MissionPillar {
  index: string;
  title: string;
  description: string;
}

export interface VisionEvolutionStage {
  index: string;
  stage: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export interface FutureAmbition {
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface RoadmapHorizon {
  index: string;
  horizon: string;
  verb: string;
  summary: string;
  focusAreas: readonly string[];
}

export interface LaunchSequenceScene {
  id: 'preparation' | 'ignition' | 'liftoff' | 'ascent' | 'orbit';
  stepNumber: string;
  label: string;
  caption: string;
  image: string;
  imageAlt: string;
  durationMs: number;
  scaleFrom: number;
  scaleTo: number;
  translateYFrom: number;
  translateYTo: number;
  objectPosition: string;
}

export interface CollaborationStep {
  index: string;
  title: string;
  detail: string;
}

export interface EcosystemVisionNode {
  id: 'academy' | 'goinjob' | 'easytoshop';
  name: string;
  role: string;
  description: string;
  route: RoutePath;
}

export interface ResponsiblePrinciple {
  index: string;
  title: string;
  description: string;
}
