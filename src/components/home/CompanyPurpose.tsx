import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Container, Divider, SectionHeading } from '@/src/components/ui';
import { PURPOSE_GAPS, TRANSFORMATION_FLOW } from '@/src/constants/home';

/**
 * Section 3 — Why We Exist
 * Editorial storytelling section pairing observed learning gaps with the proposed transformation pathway.
 */
export function CompanyPurpose() {
  return (
    <section
      aria-label="Why We Exist: From passive learning to active creation"
      className="relative border-t border-[var(--color-border-hairline)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Why We Exist"
            title="From passive learning to active creation."
            description="Swarnim Inotecs is structured around practical gaps between classroom exposure, real-world engineering, product development, and meaningful career pathways."
            accent="cyan"
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {PURPOSE_GAPS.map((gap, idx) => (
            <Reveal key={gap.index} delay={idx * 0.06}>
              <article className="h-full border-t border-[var(--color-border-subtle)] pt-6">
                <p className="font-mono text-xs text-[var(--color-accent-gold)] tabular-nums">
                  {gap.index}
                </p>
                <h3 className="mt-3 text-lg font-semibold leading-snug text-[var(--color-text-primary)]">
                  {gap.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
                  {gap.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Divider variant="accent" className="my-14 md:my-16" />

        {/* Proposed Transformation Flow */}
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[var(--color-text-muted)]">
            Proposed Transformation Pathway
          </p>

          <ol className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-0">
            {TRANSFORMATION_FLOW.map((step, idx) => {
              const isLast = idx === TRANSFORMATION_FLOW.length - 1;
              return (
                <motion.li
                  key={step}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={MOTION_VIEWPORT}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: MOTION_EASING.smooth,
                  }}
                  className="flex flex-1 items-center gap-3 lg:gap-0"
                >
                  <div
                    className={`flex w-full items-center justify-between rounded-[var(--radius-sm)] border px-4 py-3.5 lg:justify-center lg:text-center ${
                      isLast
                        ? 'border-[var(--color-accent-cyan-border)] bg-[var(--color-accent-cyan-muted)] text-[var(--color-accent-cyan)]'
                        : 'border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] text-[var(--color-text-primary)]'
                    }`}
                  >
                    <span className="text-sm font-medium whitespace-nowrap">{step}</span>
                    {!isLast && (
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)] lg:hidden rotate-90 sm:rotate-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  {!isLast && (
                    <ArrowRight
                      className="mx-2 hidden h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]/70 lg:block"
                      aria-hidden="true"
                    />
                  )}
                </motion.li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
