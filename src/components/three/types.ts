export type SceneQualityTier = 'low' | 'balanced' | 'high';

export interface SceneHostProps {
  sceneId: string;
  ariaLabel: string;
  fallbackImage?: string;
  fallbackAlt?: string;
  quality?: SceneQualityTier;
  interactive?: boolean;
  className?: string;
}
