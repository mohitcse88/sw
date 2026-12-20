import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, SectionHeading } from '@/src/components/ui';
import {
  CUSTOMER_EXPERIENCE_CONTENT,
  EASYTOSHOP_EXTERNAL_URL,
} from '@/src/constants/easytoshop';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Section 10 — Customer-focused showroom overview.
 * Directs to a verified external marketplace URL only when configured; otherwise scrolls to the showcase.
 */
export function CustomerExperienceSection() {
  const prefersReduced = useReducedMotionPref();

  const handleAction = () => {
    if (EASYTOSHOP_EXTERNAL_URL) {
      window.location.assign(EASYTOSHOP_EXTERNAL_URL);
      return;
    }
    const showcase = document.getElementById('innovation-showcase');
    if (showcase) {
      showcase.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-label="For Customers and Organizations"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              kicker={CUSTOMER_EXPERIENCE_CONTENT.kicker}
              title={CUSTOMER_EXPERIENCE_CONTENT.title}
              description={CUSTOMER_EXPERIENCE_CONTENT.description}
              accent="gold"
            />
          </Reveal>

          <Reveal delay={0.08} className="shrink-0">
            <Button
              variant="secondary"
              size="md"
              rightIcon={
                EASYTOSHOP_EXTERNAL_URL ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )
              }
              onClick={handleAction}
            >
              {EASYTOSHOP_EXTERNAL_URL
                ? CUSTOMER_EXPERIENCE_CONTENT.visitMarketplaceLabel
                : CUSTOMER_EXPERIENCE_CONTENT.ctaLabel}
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CUSTOMER_EXPERIENCE_CONTENT.values.map((value, idx) => (
            <Reveal key={value.title} delay={idx * 0.06}>
              <article className="flex h-full flex-col rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]/70 p-6">
                <span className="font-mono text-xs tabular-nums text-[var(--color-accent-gold)]">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 text-base font-medium text-[var(--color-text-primary)]">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {value.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
