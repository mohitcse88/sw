import { useMotionValue, useSpring } from 'framer-motion';
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { Container } from '@/src/components/ui';
import { HERO_AUTOPLAY_MS } from '@/src/constants/heroSlides';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import type { HeroSlideConfig } from '@/src/types/hero';
import { HeroBackdropTypography } from './HeroBackdropTypography';
import { HeroContent } from './HeroContent';
import { HeroEnvironmentLayer } from './HeroEnvironmentLayer';
import { HeroLightingLayer } from './HeroLightingLayer';
import { HeroObjectLayer } from './HeroObjectLayer';
import { HeroParticleLayer } from './HeroParticleLayer';
import { SlideControls } from './SlideControls';

interface HeroCarouselProps {
  slides: HeroSlideConfig[];
}

/**
 * Configuration-driven 7-layer cinematic hero transition engine:
 *  1. HeroEnvironmentLayer   — Dynamic background with GSAP clip-path wipe & perspective settle
 *  2. HeroLightingLayer      — Volumetric key/rim lighting & cursor-reactive sheen
 *  3. HeroBackdropTypography — Oversized architectural background lettering
 *  4. HeroParticleLayer      — Background atmospheric dust/embers plane
 *  5. HeroObjectLayer        — Genuine procedural PBR interactive 3D engineering artifact
 *  6. HeroParticleLayer      — Foreground bokeh depth plane
 *  7. HeroContent + Controls — Masked editorial typography & accessible navigation
 *
 * Supports automatic progression, swipe, mouse drag, ArrowLeft/ArrowRight/Home/End/Space keys,
 * and clean auto-pause when paused, focused, hidden, offscreen, or under reduced motion.
 */
export function HeroCarousel({ slides }: HeroCarouselProps) {
  const prefersReduced = useReducedMotionPref();
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [transitionKey, setTransitionKey] = useState(0);
  const [transitionDirection, setTransitionDirection] = useState(1);

  const [manuallyPaused, setManuallyPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [inView, setInView] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; pointerId: number; startedOnControl: boolean } | null>(null);
  const progressRef = useRef(0);
  const activeIndexRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  // Smoothed pointer coordinates normalized to [-1, 1]
  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const pointerX = useSpring(rawPointerX, { stiffness: 75, damping: 24, mass: 0.55 });
  const pointerY = useSpring(rawPointerY, { stiffness: 75, damping: 24, mass: 0.55 });

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const disableMotion = prefersReduced;
  const disablePointerParallax = disableMotion || isTouchDevice;
  const effectivePaused = manuallyPaused || focusPaused || tabHidden || !inView || prefersReduced;

  // Detect touch / coarse pointer and mobile viewport width
  useEffect(() => {
    const updateDevice = () => {
      setIsMobile(window.innerWidth < 768);
      setIsTouchDevice(window.matchMedia('(pointer: coarse)').matches);
    };
    updateDevice();
    window.addEventListener('resize', updateDevice);
    return () => window.removeEventListener('resize', updateDevice);
  }, []);

  // Track tab visibility
  useEffect(() => {
    const handleVisibility = () => {
      setTabHidden(document.visibilityState === 'hidden');
    };
    handleVisibility();
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Track hero visibility in viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const commitSlideChange = useCallback(
    (targetIndex: number, explicitDirection?: number) => {
      const total = slides.length;
      const wrapped = ((targetIndex % total) + total) % total;
      const current = activeIndexRef.current;
      if (wrapped === current) return;

      const inferredDirection =
        explicitDirection ??
        (wrapped > current
          ? current === 0 && wrapped === total - 1
            ? -1
            : 1
          : current === total - 1 && wrapped === 0
            ? 1
            : -1);

      setPrevIndex(current);
      setActiveIndex(wrapped);
      setTransitionDirection(inferredDirection);
      setTransitionKey((k) => k + 1);
      progressRef.current = 0;
      setProgress(0);
    },
    [slides.length]
  );

  const goNext = useCallback(
    () => commitSlideChange(activeIndexRef.current + 1, 1),
    [commitSlideChange]
  );
  const goPrev = useCallback(
    () => commitSlideChange(activeIndexRef.current - 1, -1),
    [commitSlideChange]
  );

  // Smooth requestAnimationFrame progress clock synced with pause states
  useEffect(() => {
    if (effectivePaused) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;

      progressRef.current += delta / HERO_AUTOPLAY_MS;
      if (progressRef.current >= 1) {
        progressRef.current = 0;
        setProgress(0);
        const current = activeIndexRef.current;
        const next = (current + 1) % slides.length;
        setPrevIndex(current);
        setActiveIndex(next);
        setTransitionDirection(1);
        setTransitionKey((k) => k + 1);
      } else {
        setProgress(progressRef.current);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [effectivePaused, slides.length]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (disablePointerParallax || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const normX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
    const normY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));

    rawPointerX.set(normX);
    rawPointerY.set(normY);
    pointerRef.current.x = normX;
    pointerRef.current.y = normY;
  };

  const handlePointerLeave = () => {
    rawPointerX.set(0);
    rawPointerY.set(0);
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;

    if (dragStartRef.current) {
      dragStartRef.current = null;
      setIsDragging(false);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    const startedOnControl = Boolean(target?.closest('button, a, input, [role="tab"]'));
    if (startedOnControl) return;

    if (event.button !== 0 && event.pointerType === 'mouse') return;
    dragStartRef.current = {
      x: event.clientX,
      pointerId: event.pointerId,
      startedOnControl,
    };
    if (event.pointerType === 'mouse') {
      setIsDragging(true);
    }
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    setIsDragging(false);

    if (!start || start.startedOnControl) return;
    const deltaX = event.clientX - start.x;

    if (Math.abs(deltaX) > 56) {
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  const activeSlide = slides[activeIndex];

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Swarnim Inotecs featured vision"
      tabIndex={-1}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        dragStartRef.current = null;
        setIsDragging(false);
      }}
      onKeyDown={(event) => {
        const target = event.target as HTMLElement | null;
        if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA') return;

        if (event.key === 'ArrowRight') {
          event.preventDefault();
          goNext();
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          goPrev();
        } else if (event.key === 'Home') {
          event.preventDefault();
          commitSlideChange(0, -1);
        } else if (event.key === 'End') {
          event.preventDefault();
          commitSlideChange(slides.length - 1, 1);
        } else if (event.key === ' ' && target === containerRef.current) {
          event.preventDefault();
          setManuallyPaused((prev) => !prev);
        }
      }}
      onFocusCapture={(event) => {
        try {
          if ((event.target as Element)?.matches?.(':focus-visible')) {
            setFocusPaused(true);
          }
        } catch {
          setFocusPaused(true);
        }
      }}
      onBlurCapture={(event) => {
        if (!containerRef.current?.contains(event.relatedTarget as Node | null)) {
          setFocusPaused(false);
        }
      }}
      className={`relative flex min-h-[min(100svh,960px)] w-full flex-col justify-between overflow-hidden bg-[#070B12] select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-default'
      }`}
    >
      {/* Layer 1 — Dynamic Background Environments */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {slides.map((slide, idx) => (
          <HeroEnvironmentLayer
            key={slide.id}
            slide={slide}
            isActive={idx === activeIndex}
            wasPrevious={idx === prevIndex}
            transitionDirection={transitionDirection}
            transitionKey={transitionKey}
            isFirst={idx === 0}
            isPaused={effectivePaused}
            pointerX={pointerX}
            pointerY={pointerY}
            disableMotion={disableMotion}
            isMobile={isMobile}
          />
        ))}
      </div>

      {/* Layer 2 — Ambient Volumetric Lighting & Specular Sheen */}
      <HeroLightingLayer
        slide={activeSlide}
        transitionKey={transitionKey}
        isPaused={effectivePaused}
        pointerX={pointerX}
        pointerY={pointerY}
        disableMotion={disableMotion}
      />

      {/* Layer 3 — Oversized Animated Background Typography */}
      <HeroBackdropTypography
        slide={activeSlide}
        transitionDirection={transitionDirection}
        transitionKey={transitionKey}
        pointerX={pointerX}
        pointerY={pointerY}
        disableMotion={disableMotion}
        isPaused={effectivePaused}
      />

      {/* Layer 4 — Background Atmospheric Particles */}
      <HeroParticleLayer
        plane="back"
        config={activeSlide.particles}
        transitionKey={transitionKey}
        transitionDirection={transitionDirection}
        isPaused={effectivePaused}
        pointerX={pointerX}
        pointerY={pointerY}
        disableMotion={disableMotion}
      />

      {/* Layer 5 — Interactive 3D Engineering Visual Object */}
      <HeroObjectLayer
        config={activeSlide.object}
        transitionKey={transitionKey}
        transitionDirection={transitionDirection}
        pointerX={pointerX}
        pointerY={pointerY}
        pointerRef={pointerRef}
        isPaused={effectivePaused}
        disableMotion={disableMotion}
      />

      {/* Layer 6 — Foreground Atmospheric Bokeh Particles */}
      <HeroParticleLayer
        plane="front"
        config={activeSlide.particles}
        transitionKey={transitionKey}
        transitionDirection={transitionDirection}
        isPaused={effectivePaused}
        pointerX={pointerX}
        pointerY={pointerY}
        disableMotion={disableMotion}
      />

      {/* Layer 7 — Editorial Foreground Content Stage */}
      <div className="relative z-30 flex flex-1 items-center pt-[calc(64px+2.5rem)] pb-8 md:pt-[calc(78px+3rem)] md:pb-12">
        <Container>
          <div aria-live={manuallyPaused ? 'polite' : 'off'}>
            <HeroContent
              slide={activeSlide}
              transitionKey={transitionKey}
              transitionDirection={transitionDirection}
              disableMotion={disableMotion}
            />
          </div>
        </Container>
      </div>

      {/* Layer 7 — Scene Controls & Progress */}
      <SlideControls
        slides={slides}
        activeIndex={activeIndex}
        progress={progress}
        isPaused={manuallyPaused}
        onSelect={(idx) => commitSlideChange(idx)}
        onPrev={goPrev}
        onNext={goNext}
        onTogglePause={() => setManuallyPaused((prev) => !prev)}
      />
    </div>
  );
}
