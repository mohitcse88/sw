import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, SectionHeading } from '@/src/components/ui';
import { EASYTOSHOP_CHALLENGE_CONTENT } from '@/src/constants/easytoshop';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Section 3 — Explains why EasyToShop exists and visualizes the transformation
 * Concept → Prototype → Innovation → Product Opportunity.
 */
export function WhyEasyToShopExists() {
  const prefersReduced = useReducedMotionPref();

  return (
    <section
      aria-label="Why EasyToShop Exists"
      className="relative overflow-hidden border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(ellipse 55% 40% at 50% 0%, rgba(212, 175, 103, 0.08), transparent 72%)',
        }}
      />

      <Container className="relative z-10">
        <Reveal>
          <SectionHeading
            kicker={EASYTOSHOP_CHALLENGE_CONTENT.kicker}
            title={EASYTOSHOP_CHALLENGE_CONTENT.title}
            description={EASYTOSHOP_CHALLENGE_CONTENT.description}
            align="center"
            accent="gold"
          />
        </Reveal>

        {/* Four core challenges */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EASYTOSHOP_CHALLENGE_CONTENT.challenges.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <article className="flex h-full flex-col rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)]/80 p-6">
                <span className="font-mono text-xs tabular-nums text-[var(--color-accent-gold)]">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 text-base font-medium leading-snug text-[var(--color-text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Animated Concept → Prototype → Innovation → Product Opportunity */}
        <div className="mt-14 rounded-[var(--radius-md)] border border-[#D4AF67]/28 bg-[var(--color-bg-deep-space)]/90 p-6 md:p-10">
          <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-7 md:gap-2">
            {EASYTOSHOP_CHALLENGE_CONTENT.transformationStages.map((stage, idx) => (
              <div key={stage.label} className="contents">
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={MOTION_VIEWPORT}
                  transition={{
                    duration: 0.45,
                    delay: prefersReduced ? 0 : idx * 0.1,
                    ease: MOTION_EASING.smooth,
                  }}
                  className="md:col-span-1 lg:col-span-1 flex flex-col items-start md:items-center md:text-center"
                >
                  <span className="font-mono text-[11px] tabular-nums text-[var(--color-accent-cyan)]">
                    STEP 0{idx + 1}
                  </span>
                  <p className="mt-1.5 text-sm font-semibold tracking-[-0.01em] text-[var(--color-text-primary)]">
                    {stage.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    {stage.note}
                  </p>
                </motion.div>

                {idx < EASYTOSHOP_CHALLENGE_CONTENT.transformationStages.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-start md:justify-center text-[#D4AF67]/75"
                  >
                    <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="mt-8 border-t border-[var(--color-border-subtle)] pt-5 text-center text-xs leading-relaxed text-[var(--color-text-muted)]">
            {EASYTOSHOP_CHALLENGE_CONTENT.disclaimer}
          </p>
        </div>
      </Container>
    </section>
  );
}
