import { motion } from 'framer-motion';
import { Reveal } from '@/src/components/motion/Reveal';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Container } from '@/src/components/ui';
import { ROADMAP_HORIZONS } from '@/src/constants/vision';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

export function FutureRoadmap() {
  const prefersReduced = useReducedMotionPref();

  return (
    <section
      aria-labelledby="future-roadmap-heading"
      className="border-t border-[var(--color-border-subtle)] bg-gradient-to-b from-[#050912] via-[#060A14] to-[#0B0D14] py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
              Conceptual Future Roadmap
            </p>
            <h2
              id="future-roadmap-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-balance text-[var(--color-text-primary)] sm:text-4xl lg:text-[2.75rem]"
            >
              From today&apos;s curiosity to tomorrow&apos;s possibilities.
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[var(--color-text-muted)]">
            Conceptual development direction—no fixed expansion dates, financial promises, or
            committed milestone schedules.
          </p>
        </Reveal>

        <div className="relative mt-16">
          {/* Animated horizontal progression line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-0 left-0 hidden h-px bg-[var(--color-border-subtle)] lg:block"
          >
            <motion.div
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={MOTION_VIEWPORT}
              transition={{ duration: 1.2, ease: MOTION_EASING.smooth }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full bg-gradient-to-r from-[var(--color-accent-cyan)] via-[#38BDF8]/70 to-[#E5A94C]/80"
            />
          </div>

          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {ROADMAP_HORIZONS.map((item, index) => {
              const isHorizonFinal = index === ROADMAP_HORIZONS.length - 1;
              return (
                <Reveal key={item.index} delay={index * 0.08} className="relative flex flex-col">
                  <div className="flex items-center gap-3.5 lg:flex-col lg:items-start lg:gap-5">
                    <span
                      className={`relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border bg-[#070B14] font-mono text-xs font-semibold tabular-nums ${
                        isHorizonFinal
                          ? 'border-[#E5A94C]/60 text-[#E5A94C]'
                          : 'border-[var(--color-accent-cyan-border)] text-[var(--color-accent-cyan)]'
                      }`}
                    >
                      {item.index}
                    </span>

                    <div className="min-w-0">
                      <p className="text-[11px] font-medium tracking-[0.16em] text-[var(--color-text-muted)] uppercase">
                        {item.horizon}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[var(--color-text-primary)]">
                        {item.verb}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[var(--color-border-subtle)] pt-4 text-xs text-[var(--color-text-muted)]">
                    {item.focusAreas.map((area) => (
                      <li key={area} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${
                            isHorizonFinal ? 'bg-[#E5A94C]' : 'bg-[var(--color-accent-cyan)]'
                          }`}
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
