import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { MotionFallback } from './MotionFallback';
import { MOTION_DURATION, MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import { VISION_CONTENT, VISION_EVOLUTION_STAGES } from '@/src/constants/vision';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

export function VisionStatement() {
  const prefersReduced = useReducedMotionPref();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);

  useEffect(() => {
    if (!autoAdvance || prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % VISION_EVOLUTION_STAGES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [autoAdvance, prefersReduced]);

  const activeStage = VISION_EVOLUTION_STAGES[activeIndex];

  return (
    <section
      id="vision-statement"
      aria-labelledby="vision-heading"
      className="scroll-mt-20 border-t border-[var(--color-border-subtle)] bg-[#050912] py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <Reveal className="max-w-3xl">
          <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
            {VISION_CONTENT.eyebrow}
          </p>
          <h2
            id="vision-heading"
            className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-balance text-[var(--color-text-primary)] sm:text-4xl lg:text-5xl"
          >
            {VISION_CONTENT.heading}
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
            {VISION_CONTENT.statement}
          </p>
        </Reveal>

        {/* Coordinated 4-scene progression viewer */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#070B12]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.index}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                  transition={{ duration: MOTION_DURATION.reveal, ease: MOTION_EASING.smooth }}
                  className="absolute inset-0"
                >
                  <MotionFallback
                    src={activeStage.image}
                    alt={activeStage.imageAlt}
                    fallbackTitle={activeStage.title}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070D]/90 via-[#04070D]/25 to-transparent"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[var(--color-accent-cyan)] uppercase tabular-nums">
                  {activeStage.index} · {activeStage.stage}
                </p>
                <p className="mt-1.5 text-sm font-medium text-white sm:text-base">
                  {activeStage.title}
                </p>
                <p className="mt-1 text-xs text-white/70">{activeStage.caption}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-5">
            <div
              role="tablist"
              aria-label="Stages of creator evolution"
              className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]"
            >
              {VISION_EVOLUTION_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveIndex(idx);
                      setAutoAdvance(false);
                    }}
                    className="group flex w-full items-start gap-4 py-5 text-left transition-colors cursor-pointer"
                  >
                    <span
                      className={`mt-0.5 font-mono text-xs tabular-nums transition-colors ${
                        isActive
                          ? 'font-semibold text-[var(--color-accent-cyan)]'
                          : 'text-[var(--color-text-muted)] group-hover:text-[var(--color-text-secondary)]'
                      }`}
                    >
                      {stage.index}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`font-display text-base font-semibold transition-colors ${
                          isActive
                            ? 'text-[var(--color-text-primary)]'
                            : 'text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)]'
                        }`}
                      >
                        {stage.title}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
                        {stage.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between gap-4 text-xs text-[var(--color-text-muted)]">
              <span>{VISION_CONTENT.disclaimer}</span>
              {!prefersReduced && (
                <button
                  type="button"
                  onClick={() => setAutoAdvance((v) => !v)}
                  className="whitespace-nowrap shrink-0 font-medium text-[var(--color-accent-cyan)] transition-opacity hover:opacity-80 cursor-pointer"
                >
                  {autoAdvance ? 'Pause Cycle' : 'Auto Cycle'}
                </button>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
