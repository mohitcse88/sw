import type { RoutePath } from './brand';

export type HeroAccent = 'cyan' | 'amber' | 'gold';
export type HeroScrimTone = 'navy' | 'industrial' | 'amber';
export type HeroObjectPreset = 'gyroscope' | 'hexnode' | 'orbital';

export interface HeroCTA {
  label: string;
  to: RoutePath | string;
}

export interface HeroLightingConfig {
  primaryColor: string;
  secondaryColor: string;
  sheenColor: string;
  rimAngleDeg: number;
  glowOpacity: number;
}

export interface HeroParticleConfig {
  primaryColor: string;
  secondaryColor: string;
  driftX: number;
  driftY: number;
  speedMultiplier: number;
  backCount: number;
  frontCount: number;
}

export interface HeroObjectConfig {
  preset: HeroObjectPreset;
  /** Desktop anchor position leaving right-side photography unobstructed */
  anchorClass: string;
  metalColor: string;
  accentColor: string;
  emissiveColor: string;
  coreTint: string;
  tiltX: number;
  tiltY: number;
  spinSpeed: number;
  label: string;
}

export interface HeroTransitionConfig {
  /** Clip-path origin used by the synchronized GSAP scene transition */
  clipDirection: 'left-to-right' | 'bottom-to-top' | 'iris-right';
  scaleFrom: number;
  perspectiveShiftX: number;
  durationMs: number;
}

export interface HeroSlideConfig {
  id: string;
  index: number;
  sceneLabel: string;
  /** Oversized architectural typography rendered behind the hero visual object */
  backdropWord: string;
  eyebrow: string;
  headingPrefix: string;
  highlightedText: string;
  headingSuffix: string;
  description: string;
  backgroundImage: string;
  mobileImage?: string;
  backgroundAlt: string;
  /** Optional muted looping video source for future cinematic upgrades */
  videoSrc?: string;
  videoPoster?: string;
  /** Focal crop position ensuring the right-weighted subject stays framed across aspect ratios */
  objectPosition: string;
  mobileObjectPosition: string;
  accent: HeroAccent;
  scrimTone: HeroScrimTone;
  lighting: HeroLightingConfig;
  particles: HeroParticleConfig;
  object: HeroObjectConfig;
  transition: HeroTransitionConfig;
  primaryCta: HeroCTA;
  secondaryCta: HeroCTA;
  aspirationalNote?: string;
}
