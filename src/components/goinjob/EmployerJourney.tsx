import { motion } from 'framer-motion';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { EMPLOYER_JOURNEY } from '@/src/constants/goinjob';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Connected four-stage journey pathway for employers.
 * Mirrors JobSeekerJourney with a cyan-forward progression accent.
 */
export function EmployerJourney() {
  const prefersReduced = useReducedMotionPref();

  return (
    <Reveal delay={0.08} className="w-full">
      <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-base font-semibold tracking-[-0.01em] text-[var(--color-text-primary)]">
          Employer Journey
        </h3>
        <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-accent-cyan)]">
          Define · Reach · Connect · Recruit
        </p>
      </div>

      <div className="relative">
        {/* Desktop connecting line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[23px] right-8 left-8 hidden h-px bg-[var(--color-border-subtle)] lg:block"
        >
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-[#7AD8F3] to-[#79B1DC]"
            initial={prefersReduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={MOTION_VIEWPORT}
            transition={{ duration: 0.9, delay: 0.1, ease: MOTION_EASING.smooth }}
          />
        </div>

        {/* Mobile vertical connecting line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-[18px] w-px bg-gradient-to-b from-[#7AD8F3]/60 to-[#79B1DC]/25 lg:hidden"
        />

        <ol className="relative grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-5">
          {EMPLOYER_JOURNEY.map((item, idx) => (
            <motion.li
              key={item.step}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={MOTION_VIEWPORT}
              transition={{
                duration: 0.5,
                delay: prefersReduced ? 0 : idx * 0.08 + 0.08,
                ease: MOTION_EASING.smooth,
              }}
              className="relative flex gap-4 lg:flex-col lg:gap-5"
            >
              <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-accent-cyan)]/45 bg-[var(--color-bg-dark-navy)] font-mono text-xs font-semibold tabular-nums text-[var(--color-accent-cyan)] lg:h-12 lg:w-12">
                {item.step}
              </div>

              <div className="flex-1 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)]/75 p-5">
                <h4 className="text-base font-medium text-[var(--color-text-primary)]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {item.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}
