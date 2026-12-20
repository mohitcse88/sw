import gsap from 'gsap';
import { type MotionValue } from 'framer-motion';
import { memo, useEffect, useRef } from 'react';
import type { HeroSlideConfig } from '@/src/types/hero';
import { HERO_EASE_CINEMATIC } from './heroMotionEngine';
import { ParallaxLayer } from './ParallaxLayer';

interface HeroBackdropTypographyProps {
  slide: HeroSlideConfig;
  transitionDirection: number;
  transitionKey: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  disableMotion: boolean;
  isPaused: boolean;
}

/**
 * Layer 3 — Oversized animated architectural background typography.
 * Sits in depth between the ambient lighting and the main 3D visual object.
 */
export const HeroBackdropTypography = memo(function HeroBackdropTypography({
  slide,
  transitionDirection,
  transitionKey,
  pointerX,
  pointerY,
  disableMotion,
  isPaused,
}: HeroBackdropTypographyProps) {
  const wordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wordRef.current;
    if (!el) return;

    if (disableMotion) {
      gsap.set(el, {
        opacity: 1,
        xPercent: 0,
        clipPath: 'inset(0% 0% 0% 0%)',
      });
      return;
    }

    const ctx = gsap.context(() => {
      const startX = transitionDirection >= 0 ? 6 : -6;
      const startClip =
        transitionDirection >= 0 ? 'inset(0% 0% 0% 18%)' : 'inset(0% 18% 0% 0%)';

      gsap.fromTo(
        el,
        {
          xPercent: startX,
          opacity: 0,
          clipPath: startClip,
        },
        {
          xPercent: 0,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: Math.min(slide.transition.durationMs / 1000 + 0.08, 1.1),
          ease: HERO_EASE_CINEMATIC,
        }
      );
    }, el);

    return () => ctx.revert();
  }, [transitionKey, transitionDirection, disableMotion, slide.transition.durationMs]);

  const strokeColor =
    slide.accent === 'amber'
      ? 'rgba(244, 207, 147, 0.16)'
      : slide.accent === 'gold'
        ? 'rgba(212, 175, 103, 0.16)'
        : 'rgba(122, 216, 243, 0.14)';

  const fillGradient =
    slide.accent === 'amber'
      ? 'linear-gradient(180deg, rgba(244, 207, 147, 0.085) 0%, rgba(244, 207, 147, 0.01) 100%)'
      : 'linear-gradient(180deg, rgba(245, 247, 250, 0.075) 0%, rgba(122, 216, 243, 0.012) 100%)';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 flex items-end overflow-hidden pb-20 sm:items-center sm:pb-0"
    >
      <ParallaxLayer
        pointerX={pointerX}
        pointerY={pointerY}
        depthPx={28}
        disabled={disableMotion || isPaused}
        className="w-full"
      >
        <div
          ref={wordRef}
          className="select-none whitespace-nowrap pl-[3vw] font-semibold uppercase tracking-[-0.045em] leading-[0.82] will-change-transform"
          style={{
            fontSize: 'clamp(4.2rem, 15.2vw, 15.5rem)',
            WebkitTextStroke: `1px ${strokeColor}`,
            backgroundImage: fillGradient,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            transform: 'translate3d(0, 0, 0)',
          }}
        >
          {slide.backdropWord}
        </div>
      </ParallaxLayer>
    </div>
  );
});
