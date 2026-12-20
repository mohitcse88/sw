import { motion, type MotionValue } from 'framer-motion';
import { ImageOff } from 'lucide-react';
import { useState } from 'react';
import { HERO_AUTOPLAY_MS } from '@/src/constants/heroSlides';
import type { HeroSlideConfig } from '@/src/types/hero';
import { ParallaxLayer } from './ParallaxLayer';

interface CinematicBackgroundProps {
  slide: HeroSlideConfig;
  isActive: boolean;
  isFirst: boolean;
  isPaused: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  disableMotion: boolean;
  isMobile: boolean;
}

/**
 * Full-bleed responsive cinematic background layer supporting:
 * - High-resolution static photography with right-weighted focal framing
 * - Optional future muted inline video with poster fallback
 * - Slow, non-distorting camera drift (compositor-only scale)
 * - Measured directional scrims ensuring left-side text contrast
 */
export function CinematicBackground({
  slide,
  isActive,
  isFirst,
  isPaused,
  pointerX,
  pointerY,
  disableMotion,
  isMobile,
}: CinematicBackgroundProps) {
  const [imageError, setImageError] = useState(false);

  const imageSrc = isMobile && slide.mobileImage ? slide.mobileImage : slide.backgroundImage;
  const focalPoint = isMobile ? slide.mobileObjectPosition : slide.objectPosition;

  // Measured directional contrast scrims tailored per slide environment
  const leftScrimGradient =
    slide.scrimTone === 'amber'
      ? 'linear-gradient(90deg, rgba(7,11,18,0.92) 0%, rgba(7,11,18,0.72) 34%, rgba(7,11,18,0.22) 60%, rgba(7,11,18,0.06) 100%)'
      : slide.scrimTone === 'industrial'
        ? 'linear-gradient(90deg, rgba(7,11,18,0.94) 0%, rgba(7,11,18,0.76) 36%, rgba(7,11,18,0.24) 62%, rgba(7,11,18,0.08) 100%)'
        : 'linear-gradient(90deg, rgba(7,11,18,0.93) 0%, rgba(7,11,18,0.72) 34%, rgba(7,11,18,0.18) 58%, rgba(7,11,18,0.06) 100%)';

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#070B12]">
      <ParallaxLayer
        pointerX={pointerX}
        pointerY={pointerY}
        depthPx={8}
        disabled={disableMotion}
        className="h-full w-full scale-[1.03]"
      >
        <motion.div
          className="h-full w-full will-change-transform"
          initial={false}
          animate={
            disableMotion
              ? { scale: 1 }
              : isActive && !isPaused
                ? { scale: 1.035 }
                : { scale: 1.0 }
          }
          transition={{
            duration: disableMotion ? 0 : HERO_AUTOPLAY_MS / 1000 + 0.8,
            ease: 'linear',
          }}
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
                <ImageOff className="h-8 w-8 mb-2 opacity-60" aria-hidden="true" />
                <span className="text-xs max-w-xs">{slide.sceneLabel}</span>
              </div>
            </div>
          )}
        </motion.div>
      </ParallaxLayer>

      {/* Desktop left-to-right readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{ background: leftScrimGradient }}
      />

      {/* Mobile stronger protective scrim so text remains legible across crops */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 md:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(7,11,18,0.62) 0%, rgba(7,11,18,0.72) 48%, rgba(7,11,18,0.94) 100%)',
        }}
      />
    </div>
  );
}
