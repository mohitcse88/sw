import { motion } from 'framer-motion';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, SectionHeading } from '@/src/components/ui';
import { DEVELOPMENT_PROCESS_STEPS } from '@/src/constants/innovation';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Section 13 — Seven-stage engineering development pathway.
 * Responsive timeline clearly distinguished from any commercial approval policy.
 */
export function EngineeringDevelopmentJourney() {
  const prefersReduced = useReducedMotionPref();

  return (
    <section
      aria-label="How Innovation Takes Shape"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker="ENGINEERING PROCESS"
            title="How innovation takes shape."
            description="An iterative learning and problem-solving rhythm helping turn initial questions into thoughtful prototypes and stronger engineering understanding."
            align="center"
            accent="cyan"
          />
        </Reveal>

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-[17px] w-px bg-gradient-to-b from-[#7AD8F3]/65 to-[#79B1DC]/25 lg:hidden"
          />

          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-7 lg:gap-3">
            {DEVELOPMENT_PROCESS_STEPS.map((item, idx) => (
              <motion.li
                key={item.step}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{
                  duration: 0.44,
                  delay: prefersReduced ? 0 : idx * 0.05,
                  ease: MOTION_EASING.smooth,
                }}
                className="relative flex gap-4 lg:flex-col lg:gap-0"
              >
                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-accent-cyan)]/50 bg-[var(--color-bg-dark-navy)] font-mono text-xs font-semibold tabular-nums text-[var(--color-accent-cyan)] lg:mb-4">
                  0{item.step}
                </div>

                <div className="flex flex-1 flex-col rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]/75 p-4">
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <p className="mt-8 text-center text-xs text-[var(--color-text-muted)]">
          Illustrative learning and engineering cycle—not an established commercial product approval workflow.
        </p>
      </Container>
    </section>
  );
}
