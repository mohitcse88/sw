import { motion } from 'framer-motion';
import { Reveal } from '@/src/components/motion/Reveal';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Container } from '@/src/components/ui';
import { COLLABORATION_WORKFLOW } from '@/src/constants/contact';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

export function CollaborationJourney() {
  const prefersReduced = useReducedMotionPref();

  return (
    <section
      aria-labelledby="collaboration-journey-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[#070B14] py-20 sm:py-24"
    >
      <Container>
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
              Collaboration Process
            </p>
            <h2
              id="collaboration-journey-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-4xl"
            >
              How collaboration works.
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[var(--color-text-muted)]">
            Conceptual process only—does not guarantee partnership acceptance or specific business
            outcomes.
          </p>
        </Reveal>

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-0 left-0 hidden h-px bg-[var(--color-border-subtle)] lg:block"
          >
            <motion.div
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={MOTION_VIEWPORT}
              transition={{ duration: 1.0, ease: MOTION_EASING.smooth }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full bg-gradient-to-r from-[var(--color-accent-cyan)] to-[var(--color-accent-gold)]"
            />
          </div>

          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {COLLABORATION_WORKFLOW.map((step, index) => (
              <Reveal key={step.index} delay={index * 0.06} className="relative">
                <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--color-accent-cyan-border)] bg-[#070B14] font-mono text-xs font-semibold tabular-nums text-[var(--color-accent-cyan)]">
                  {step.index}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-[var(--color-text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
