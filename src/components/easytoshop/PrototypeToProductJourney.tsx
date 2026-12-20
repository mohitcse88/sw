import { motion } from 'framer-motion';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, SectionHeading } from '@/src/components/ui';
import { PROTOTYPE_TO_PRODUCT_STAGES } from '@/src/constants/easytoshop';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Section 7 — Eight-stage prototype-to-product engineering pathway.
 * Renders as a connected 4×2 workflow on desktop and a vertical timeline on mobile,
 * remaining fully readable without animation.
 */
export function PrototypeToProductJourney() {
  const prefersReduced = useReducedMotionPref();

  return (
    <section
      aria-label="From Prototype to Product Pathway"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker="DEVELOPMENT PATHWAY"
            title="From curiosity to commercial possibilities."
            description="Every original product progresses through structured iteration and review before any commercial opportunity is considered. Nothing advances automatically."
            align="center"
            accent="gold"
          />
        </Reveal>

        <div className="relative mt-14">
          {/* Mobile vertical connecting line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-[17px] w-px bg-gradient-to-b from-[#D4AF67]/65 via-[#7AD8F3]/40 to-[#D4AF67]/65 sm:hidden"
          />

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROTOTYPE_TO_PRODUCT_STAGES.map((item, idx) => (
              <motion.li
                key={item.stage}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{
                  duration: 0.46,
                  delay: prefersReduced ? 0 : idx * 0.055,
                  ease: MOTION_EASING.smooth,
                }}
                className="relative flex gap-4 sm:flex-col sm:gap-0"
              >
                {/* Step marker */}
                <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4AF67]/50 bg-[var(--color-bg-deep-space)] font-mono text-xs font-semibold tabular-nums text-[var(--color-accent-gold)] sm:mb-4">
                  0{item.stage}
                </div>

                {/* Card surface */}
                <div className="flex flex-1 flex-col rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)]/80 p-5 transition-colors hover:border-[#D4AF67]/35">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent-cyan)]">
                    Stage {item.stage}
                  </p>
                  <h3 className="mt-1.5 text-base font-medium text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <Reveal delay={0.12} className="mt-10 text-center">
          <p className="mx-auto max-w-[66ch] text-xs leading-relaxed text-[var(--color-text-muted)]">
            Completing a prototype or submitting an idea does not guarantee acceptance, listing, sales volume, or income. Each stage depends on originality, safety, quality, ownership clarity, and appropriate authorization.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
