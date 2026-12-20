import { motion } from 'framer-motion';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { EASYTOSHOP_DETAIL } from '@/src/constants/ecosystem';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * 8-step product development journey for EasyToShop.
 * Clearly communicates review gates, quality/safety checks, and parental consent requirements.
 */
export function ProductDevelopmentJourney() {
  const prefersReduced = useReducedMotionPref();

  return (
    <div className="mt-10 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#070B12]/70 p-6 md:p-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
          Product Development & Review Journey
        </h3>
        <span className="font-mono text-[11px] text-[var(--color-accent-gold)]">
          8 gated stages · Concept pathway
        </span>
      </div>

      <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {EASYTOSHOP_DETAIL.journey.map((item, idx) => (
          <motion.li
            key={item.step}
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0.4, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={MOTION_VIEWPORT}
            transition={{
              duration: prefersReduced ? 0.01 : 0.38,
              delay: prefersReduced ? 0 : idx * 0.05,
              ease: MOTION_EASING.smooth,
            }}
            className="flex flex-col rounded-[var(--radius-xs)] border border-[var(--color-border-hairline)] bg-[var(--color-bg-dark-navy)] p-4"
          >
            <span className="font-mono text-xs text-[var(--color-accent-gold)] tabular-nums">
              {item.step}
            </span>
            <span className="mt-2 text-sm font-medium text-[var(--color-text-primary)] leading-snug">
              {item.title}
            </span>
          </motion.li>
        ))}
      </ol>

      <p className="mt-6 text-xs leading-relaxed text-[var(--color-text-muted)]">
        {EASYTOSHOP_DETAIL.governanceNote}
      </p>
    </div>
  );
}
