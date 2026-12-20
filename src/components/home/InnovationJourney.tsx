import { motion } from 'framer-motion';
import {
  Compass,
  Hammer,
  Lightbulb,
  Package,
  Search,
  TrendingUp,
} from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Container, SectionHeading } from '@/src/components/ui';
import { JOURNEY_STAGES } from '@/src/constants/home';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

const STAGE_ICONS = {
  discover: Search,
  learn: Compass,
  build: Hammer,
  innovate: Lightbulb,
  create: Package,
  grow: TrendingUp,
};

/**
 * Section 6 — How Our Ecosystem Works
 * Six connected stages displayed as a horizontal connected pathway on desktop
 * and a clean accessible vertical timeline on mobile.
 */
export function InnovationJourney() {
  const prefersReduced = useReducedMotionPref();

  return (
    <section
      aria-label="How Our Ecosystem Works"
      className="relative border-t border-[var(--color-border-hairline)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker="How Our Ecosystem Works"
            title="From curiosity to creation."
            description="Six connected stages illustrating how practical exploration grows into original engineering, reviewed product concepts, and long-term opportunities."
            accent="cyan"
          />
        </Reveal>

        {/* Horizontal Progress Track (Desktop) */}
        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-0 right-0 top-[22px] h-px bg-[var(--color-border-subtle)]"
          >
            <motion.div
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={MOTION_VIEWPORT}
              transition={{ duration: prefersReduced ? 0.01 : 1.1, ease: MOTION_EASING.smooth }}
              className="h-full w-full origin-left bg-gradient-to-r from-[var(--color-accent-cyan)] via-[var(--color-accent-gold)] to-[var(--color-accent-amber)]"
            />
          </div>

          <ol className="relative grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
            {JOURNEY_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.id];
              return (
                <motion.li
                  key={stage.id}
                  initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={MOTION_VIEWPORT}
                  transition={{
                    duration: prefersReduced ? 0.01 : 0.48,
                    delay: prefersReduced ? 0 : idx * 0.08,
                    ease: MOTION_EASING.smooth,
                  }}
                  className="relative flex gap-5 lg:flex-col lg:gap-0"
                >
                  {/* Vertical rail on mobile */}
                  {idx < JOURNEY_STAGES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[22px] top-12 bottom-[-32px] w-px bg-[var(--color-border-subtle)] lg:hidden"
                    />
                  )}

                  {/* Stage Node */}
                  <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--color-border-strong)] bg-[var(--color-bg-deep-space)] text-[var(--color-accent-cyan)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>

                  {/* Stage Content */}
                  <div className="lg:mt-6">
                    <p className="font-mono text-[11px] text-[var(--color-text-muted)] tabular-nums">
                      Stage {stage.number}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-[var(--color-text-primary)]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {stage.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
