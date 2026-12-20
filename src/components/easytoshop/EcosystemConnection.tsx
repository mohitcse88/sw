import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, SectionHeading } from '@/src/components/ui';
import { ECOSYSTEM_CONNECTION_CONTENT } from '@/src/constants/easytoshop';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { cn } from '@/src/utils/cn';

/**
 * Section 12 — Connected visualization positioning Swarnim Inotecs as the parent company
 * uniting Swarnim Academy, EasyToShop, and Goinjob.
 */
export function EcosystemConnection() {
  const { navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();

  return (
    <section
      aria-label="Connection with Swarnim Inotecs Ecosystem"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker={ECOSYSTEM_CONNECTION_CONTENT.kicker}
            title={ECOSYSTEM_CONNECTION_CONTENT.title}
            description={ECOSYSTEM_CONNECTION_CONTENT.description}
            align="center"
            accent="gold"
          />
        </Reveal>

        {/* Parent Company Node & Animated Vertical/Fan Lines */}
        <div className="mt-12 flex flex-col items-center">
          <div className="rounded-[var(--radius-sm)] border border-[#D4AF67]/50 bg-[var(--color-bg-dark-navy)] px-6 py-3 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-gold)]">
              Parent Company
            </p>
            <p className="mt-0.5 text-base font-semibold tracking-[-0.01em] text-[var(--color-text-primary)]">
              Swarnim Inotecs
            </p>
          </div>

          {/* Desktop subtle SVG connector fan */}
          <svg
            aria-hidden="true"
            viewBox="0 0 900 56"
            className="hidden h-14 w-full max-w-4xl md:block"
            fill="none"
          >
            <motion.path
              d="M450 0 L450 28 L150 28 L150 56"
              stroke="rgba(212,175,103,0.45)"
              strokeWidth="1"
              initial={prefersReduced ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={MOTION_VIEWPORT}
              transition={{ duration: 0.75, ease: MOTION_EASING.smooth }}
            />
            <motion.path
              d="M450 0 L450 56"
              stroke="rgba(212,175,103,0.65)"
              strokeWidth="1.25"
              initial={prefersReduced ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={MOTION_VIEWPORT}
              transition={{ duration: 0.6, ease: MOTION_EASING.smooth }}
            />
            <motion.path
              d="M450 0 L450 28 L750 28 L750 56"
              stroke="rgba(122,216,243,0.45)"
              strokeWidth="1"
              initial={prefersReduced ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={MOTION_VIEWPORT}
              transition={{ duration: 0.75, ease: MOTION_EASING.smooth }}
            />
          </svg>
          <div aria-hidden="true" className="h-6 w-px bg-[#D4AF67]/40 md:hidden" />
        </div>

        {/* Three Business Pillars */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {ECOSYSTEM_CONNECTION_CONTENT.pillars.map((pillar, idx) => {
            const isCurrent = 'isCurrent' in pillar && pillar.isCurrent;
            return (
              <Reveal key={pillar.id} delay={idx * 0.08}>
                <article
                  className={cn(
                    'flex h-full flex-col justify-between rounded-[var(--radius-md)] border p-7 transition-colors',
                    isCurrent
                      ? 'border-[#D4AF67]/55 bg-[var(--color-bg-tech-blue)]/80'
                      : 'border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]/75 hover:border-[var(--color-border-strong)]'
                  )}
                >
                  <div>
                    <p
                      className={cn(
                        'text-[11px] font-semibold uppercase tracking-[0.14em]',
                        isCurrent ? 'text-[var(--color-accent-gold)]' : 'text-[var(--color-text-muted)]'
                      )}
                    >
                      {isCurrent ? `${pillar.role} · Current Page` : pillar.role}
                    </p>
                    <h3 className="mt-3 text-xl font-medium tracking-[-0.015em] text-[var(--color-text-primary)]">
                      {pillar.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {pillar.description}
                    </p>
                  </div>

                  {!isCurrent && (
                    <div className="mt-7 border-t border-[var(--color-border-subtle)] pt-4">
                      <button
                        type="button"
                        onClick={() => navigate(pillar.href)}
                        className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent-gold)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]"
                      >
                        <span>Explore {pillar.name}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Multiple Pathways Outcome Line */}
        <Reveal delay={0.14} className="mt-10 flex flex-col items-center gap-6 text-center">
          <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
            Possible pathways:{' '}
            <span className="text-[var(--color-text-primary)]">
              {ECOSYSTEM_CONNECTION_CONTENT.outcomes.join(' · ')}
            </span>
          </p>

          <Button
            variant="secondary"
            size="lg"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => navigate(ECOSYSTEM_CONNECTION_CONTENT.ctaHref)}
          >
            {ECOSYSTEM_CONNECTION_CONTENT.ctaLabel}
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
