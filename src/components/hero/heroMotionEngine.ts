import gsap from 'gsap';
import type { HeroTransitionConfig } from '@/src/types/hero';

export const HERO_EASE_CINEMATIC = 'power3.out';
export const HERO_EASE_EXIT = 'power2.in';
export const HERO_EASE_OBJECT = 'expo.out';

/**
 * Returns initial and target CSS clip-path strings for coordinated GSAP scene transitions.
 */
export function getSceneClipPaths(
  direction: HeroTransitionConfig['clipDirection'],
  slideDelta: number
): { from: string; to: string } {
  const reverse = slideDelta < 0;

  switch (direction) {
    case 'bottom-to-top':
      return {
        from: reverse ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)',
        to: 'inset(0% 0% 0% 0%)',
      };
    case 'iris-right':
      return {
        from: 'circle(10% at 72% 48%)',
        to: 'circle(145% at 72% 48%)',
      };
    case 'left-to-right':
    default:
      return {
        from: reverse ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)',
        to: 'inset(0% 0% 0% 0%)',
      };
  }
}

let cachedSoftwareGl: boolean | null = null;

/**
 * Detects software WebGL renderers (SwiftShader, llvmpipe, WARP) purely for rendering-cost tuning.
 * Never alters scene contents, layout, or UI.
 */
export function detectSoftwareWebGL(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') return false;

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    cachedSoftwareGl = true;
  }

  return cachedSoftwareGl;
}

/**
 * Creates a safe GSAP timeline helper returning a clean reversal handle for unmount.
 */
export function createSceneTimeline(onComplete?: () => void) {
  return gsap.timeline({
    defaults: {
      ease: HERO_EASE_CINEMATIC,
      overwrite: 'auto',
    },
    onComplete,
  });
}
