import gsap from 'gsap';
import { type MotionValue } from 'framer-motion';
import { ImageOff } from 'lucide-react';
import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HERO_AUTOPLAY_MS } from '@/src/constants/heroSlides';
import type { HeroSlideConfig } from '@/src/types/hero';
import { HERO_EASE_CINEMATIC, getSceneClipPaths } from './heroMotionEngine';
import { ParallaxLayer } from './ParallaxLayer';

interface HeroEnvironmentLayerProps {
  slide: HeroSlideConfig;
  isActive: boolean;
  wasPrevious: boolean;
  transitionDirection: number;
  transitionKey: number;
  isFirst: boolean;
  isPaused: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  disableMotion: boolean;
  isMobile: boolean;
}

/**
 * Layer 1 — Dynamic background environment.
 * Driven by synchronized GSAP clip-path reveal, perspective tilt settle,
 * and restrained Ken Burns camera drift.
 */
export const HeroEnvironmentLayer = memo(function HeroEnvironmentLayer({
  slide,
  isActive,
  wasPrevious,
  transitionDirection,
  transitionKey,
  isFirst,
  isPaused,
  pointerX,
  pointerY,
  disableMotion,
  isMobile,
}: HeroEnvironmentLayerProps) {
  const [imageError, setImageError] = useState(false);
  const layerRef = useRef<HTMLDivElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const driftTweenRef = useRef<gsap.core.Tween | null>(null);
  const hasMountedRef = useRef(false);

  const imageSrc = isMobile && slide.mobileImage ? slide.mobileImage : slide.backgroundImage;
  const focalPoint = isMobile ? slide.mobileObjectPosition : slide.objectPosition;

  // Coordinated GSAP reveal & perspective settle whenever active slide changes
  useLayoutEffect(() => {
    const layerEl = layerRef.current;
    const mediaEl = mediaWrapRef.current;
    if (!layerEl || !mediaEl) return;

    const ctx = gsap.context(() => {
      if (isActive) {
        if (!hasMountedRef.current || disableMotion) {
          hasMountedRef.current = true;
          gsap.set(layerEl, {
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            zIndex: 2,
          });
          gsap.set(mediaEl, {
            scale: disableMotion ? 1.0 : 1.02,
            xPercent: 0,
            rotationY: 0,
          });
          return;
        }

        const dur = slide.transition.durationMs / 1000;
        const clip = getSceneClipPaths(slide.transition.clipDirection, transitionDirection);

        gsap.set(layerEl, { zIndex: 3, opacity: 1 });
        gsap.fromTo(
          layerEl,
          { clipPath: clip.from, opacity: 0.92 },
          {
            clipPath: clip.to,
            opacity: 1,
            duration: dur,
            ease: HERO_EASE_CINEMATIC,
          }
        );

        gsap.fromTo(
          mediaEl,
          {
            scale: slide.transition.scaleFrom,
            xPercent: slide.transition.perspectiveShiftX * (transitionDirection >= 0 ? 1 : -1),
            rotationY: transitionDirection >= 0 ? -1.4 : 1.4,
          },
          {
            scale: 1.025,
            xPercent: 0,
            rotationY: 0,
            duration: dur + 0.14,
            ease: HERO_EASE_CINEMATIC,
          }
        );
      } else if (wasPrevious && !disableMotion) {
        gsap.set(layerEl, { zIndex: 1, clipPath: 'inset(0% 0% 0% 0%)' });
        gsap.to(mediaEl, {
          scale: 0.985,
          xPercent: transitionDirection >= 0 ? -2.2 : 2.2,
          duration: slide.transition.durationMs / 1000,
          ease: HERO_EASE_CINEMATIC,
        });
        gsap.to(layerEl, {
          opacity: 0,
          duration: slide.transition.durationMs / 1000,
          ease: 'power2.inOut',
        });
      } else {
        gsap.set(layerEl, { zIndex: 0, opacity: 0, clipPath: 'inset(0% 0% 0% 0%)' });
      }
    }, layerEl);

    return () => ctx.revert();
  }, [
    isActive,
    wasPrevious,
    transitionDirection,
    transitionKey,
    disableMotion,
    slide.transition.clipDirection,
    slide.transition.durationMs,
    slide.transition.perspectiveShiftX,
    slide.transition.scaleFrom,
  ]);

  // Continuous restrained ambient zoom drift while active and unpaused
  useEffect(() => {
    const mediaEl = mediaWrapRef.current;
    if (!mediaEl) return;

    driftTweenRef.current?.kill();
    driftTweenRef.current = null;

    if (!isActive || isPaused || disableMotion) return;

    const timer = window.setTimeout(() => {
      driftTweenRef.current = gsap.to(mediaEl, {
        scale: 1.065,
        duration: HERO_AUTOPLAY_MS / 1000 + 1.2,
        ease: 'none',
      });
    }, Math.min(slide.transition.durationMs, 850));

    return () => {
      window.clearTimeout(timer);
      driftTweenRef.current?.kill();
      driftTweenRef.current = null;
    };
  }, [isActive, isPaused, disableMotion, transitionKey, slide.transition.durationMs]);

  const leftScrimGradient =
    slide.scrimTone === 'amber'
      ? 'linear-gradient(90deg, rgba(7,11,18,0.93) 0%, rgba(7,11,18,0.74) 36%, rgba(7,11,18,0.22) 62%, rgba(7,11,18,0.06) 100%)'
      : slide.scrimTone === 'industrial'
        ? 'linear-gradient(90deg, rgba(7,11,18,0.94) 0%, rgba(7,11,18,0.78) 38%, rgba(7,11,18,0.24) 64%, rgba(7,11,18,0.08) 100%)'
        : 'linear-gradient(90deg, rgba(7,11,18,0.93) 0%, rgba(7,11,18,0.72) 35%, rgba(7,11,18,0.20) 60%, rgba(7,11,18,0.06) 100%)';

  return (
    <div
      ref={layerRef}
      aria-hidden={!isActive}
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#070B12]"
      style={{
        perspective: '1400px',
      }}
    >
      <ParallaxLayer
        pointerX={pointerX}
        pointerY={pointerY}
        depthPx={12}
        disabled={disableMotion || isPaused}
        className="h-full w-full scale-[1.04]"
      >
        <div
          ref={mediaWrapRef}
          className="h-full w-full will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {slide.videoSrc && isActive && !disableMotion ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={slide.videoPoster ?? slide.backgroundImage}
              className="h-full w-full object-cover"
              style={{ objectPosition: focalPoint }}
              aria-label={slide.backgroundAlt}
            >
              <source src={slide.videoSrc} type="video/mp4" />
            </video>
          ) : !imageError ? (
            <img
              src={imageSrc}
              alt={slide.backgroundAlt}
              referrerPolicy="no-referrer"
              loading={isFirst ? 'eager' : 'lazy'}
              fetchPriority={isFirst ? 'high' : 'auto'}
              onError={() => setImageError(true)}
              className="h-full w-full object-cover select-none"
              style={{ objectPosition: focalPoint }}
              draggable={false}
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-end p-12"
              style={{
                background:
                  'radial-gradient(ellipse 65% 65% at 75% 45%, rgba(16, 35, 51, 0.92), rgba(7, 11, 18, 1) 75%)',
              }}
            >
              <div className="flex flex-col items-center text-center text-[var(--color-text-muted)]">
                <ImageOff className="mb-2 h-8 w-8 opacity-60" aria-hidden="true" />
                <span className="max-w-xs text-xs">{slide.sceneLabel}</span>
              </div>
            </div>
          )}
        </div>
      </ParallaxLayer>

      {/* Desktop left-to-right readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{ background: leftScrimGradient }}
      />

      {/* Mobile protective vertical scrim keeping copy readable across crops */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 md:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(7,11,18,0.62) 0%, rgba(7,11,18,0.74) 48%, rgba(7,11,18,0.95) 100%)',
        }}
      />
    </div>
  );
});
