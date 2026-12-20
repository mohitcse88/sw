import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { CinematicMediaControls } from './CinematicMediaControls';
import { MotionFallback } from './MotionFallback';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Container } from '@/src/components/ui';
import { LAUNCH_SEQUENCE_SCENES } from '@/src/constants/vision';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

interface CinematicLaunchExperienceProps {
  replayTrigger: number;
}

export function CinematicLaunchExperience({ replayTrigger }: CinematicLaunchExperienceProps) {
  const prefersReduced = useReducedMotionPref();
  const sectionRef = useRef<HTMLElement>(null);

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const currentScene = LAUNCH_SEQUENCE_SCENES[sceneIndex] ?? LAUNCH_SEQUENCE_SCENES[0];

  // Pause sequence automatically when scrolled offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Respond to external Replay action from the Orbital section
  useEffect(() => {
    if (replayTrigger === 0) return;
    setSceneIndex(0);
    setHasStarted(true);
    setIsComplete(false);
    setIsPlaying(!prefersReduced);
  }, [replayTrigger, prefersReduced]);

  // Advance across the 5 photorealistic crossfade scenes when playing and visible
  useEffect(() => {
    if (!isPlaying || !isVisible || isComplete) return;
    const timer = window.setTimeout(() => {
      if (sceneIndex < LAUNCH_SEQUENCE_SCENES.length - 1) {
        setSceneIndex((prev) => prev + 1);
      } else {
        setIsPlaying(false);
        setIsComplete(true);
      }
    }, currentScene.durationMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, isVisible, isComplete, sceneIndex, currentScene.durationMs]);

  const handleStart = () => {
    setHasStarted(true);
    setIsComplete(false);
    setSceneIndex(0);
    setIsPlaying(true);
  };

  const handlePause = () => setIsPlaying(false);
  const handleResume = () => {
    if (isComplete) {
      handleReplay();
      return;
    }
    setIsPlaying(true);
  };

  const handleReplay = () => {
    setSceneIndex(0);
    setHasStarted(true);
    setIsComplete(false);
    setIsPlaying(true);
  };

  const handleSkip = () => {
    setIsPlaying(false);
    document.getElementById('orbital-experience')?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const handleJumpScene = (index: number) => {
    setHasStarted(true);
    setSceneIndex(index);
    setIsComplete(index === LAUNCH_SEQUENCE_SCENES.length - 1 && !isPlaying);
  };

  return (
    <section
      id="launch-experience"
      ref={sectionRef}
      aria-labelledby="launch-heading"
      className="relative isolate flex min-h-[88vh] w-full flex-col justify-between overflow-hidden border-t border-[#E5A94C]/20 bg-[#0B0A0D] py-20 sm:py-28 lg:min-h-[92vh]"
    >
      {/* Full-bleed crossfade sequence stage */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentScene.id}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: currentScene.scaleFrom, y: currentScene.translateYFrom }}
            animate={
              prefersReduced
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: isPlaying ? currentScene.scaleTo : currentScene.scaleFrom,
                    y: isPlaying ? currentScene.translateYTo : currentScene.translateYFrom,
                  }
            }
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.0, ease: MOTION_EASING.smooth },
              scale: { duration: currentScene.durationMs / 1000 + 0.8, ease: 'linear' },
              y: { duration: currentScene.durationMs / 1000 + 0.8, ease: 'linear' },
            }}
            className="absolute inset-0 will-change-transform"
          >
            <MotionFallback
              src={currentScene.image}
              alt={currentScene.imageAlt}
              objectPosition={currentScene.objectPosition}
              fallbackTitle={`Scene ${currentScene.stepNumber} · ${currentScene.label}`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Warm aerospace dusk scrim keeping left copy readable and right rocket unobstructed */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#09080B]/92 via-[#0D0A0B]/62 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#05080F] via-transparent to-[#0B0D14]/80"
        />
      </div>

      {/* Top narrative header */}
      <Container className="relative z-10">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-[0.22em] text-[#E5A94C] uppercase">
            Beyond Conventional Boundaries
          </p>
          <h2
            id="launch-heading"
            className="mt-4 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-balance text-white sm:text-5xl lg:text-[3.75rem]"
          >
            Innovation has no boundaries.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
            Every meaningful breakthrough begins with curiosity and the courage to imagine
            possibilities beyond what already exists.
          </p>
        </div>
      </Container>

      {/* Bottom interactive sequence bar & honest visual disclaimer */}
      <Container className="relative z-10 mt-20 sm:mt-28">
        <div className="flex flex-col gap-6 border-t border-white/15 pt-6">
          {/* Scene timeline selector */}
          <div
            className="grid grid-cols-2 gap-2 sm:grid-cols-5"
            role="tablist"
            aria-label="Launch visual sequence scenes"
          >
            {LAUNCH_SEQUENCE_SCENES.map((scene, idx) => {
              const active = idx === sceneIndex;
              const visited = idx < sceneIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleJumpScene(idx)}
                  className="group flex flex-col gap-2 text-left cursor-pointer"
                >
                  <div className="h-[2px] w-full overflow-hidden bg-white/15">
                    {active ? (
                      <motion.div
                        key={`${scene.id}-${isPlaying}-${isComplete}-${replayTrigger}`}
                        initial={{ scaleX: isComplete ? 1 : prefersReduced || !isPlaying ? 0.35 : 0 }}
                        animate={{ scaleX: isComplete || (isPlaying && isVisible) ? 1 : 0.35 }}
                        transition={{
                          duration:
                            isPlaying && isVisible && !prefersReduced && !isComplete
                              ? scene.durationMs / 1000
                              : 0.25,
                          ease: 'linear',
                        }}
                        style={{ transformOrigin: '0% 50%' }}
                        className="h-full w-full bg-[#E5A94C]"
                      />
                    ) : (
                      <div
                        className={`h-full transition-all duration-300 ${
                          visited ? 'w-full bg-white/55' : 'w-0 bg-[#E5A94C]'
                        }`}
                      />
                    )}
                  </div>
                  <span
                    className={`truncate font-mono text-[11px] tabular-nums transition-colors ${
                      active
                        ? 'font-semibold text-[#E5A94C]'
                        : 'text-white/60 group-hover:text-white/90'
                    }`}
                  >
                    {scene.stepNumber} · {scene.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-white" aria-live="polite">
                {currentScene.caption}
              </p>
              <p className="mt-1.5 text-xs text-white/55">
                Conceptual still-frame crossfade sequence (not live video footage or an operational
                launch simulation).
              </p>
            </div>

            <CinematicMediaControls
              hasStarted={hasStarted}
              isPlaying={isPlaying}
              isComplete={isComplete}
              onStart={handleStart}
              onPause={handlePause}
              onResume={handleResume}
              onReplay={handleReplay}
              onSkip={handleSkip}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
