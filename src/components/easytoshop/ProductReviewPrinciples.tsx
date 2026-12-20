import { ShieldCheck } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, SectionHeading } from '@/src/components/ui';
import { REVIEW_PRINCIPLES_CONTENT } from '@/src/constants/easytoshop';

/**
 * Section 11 — Proposed review principles emphasizing safety, ownership, quality, and transparency.
 * Explicitly avoids claiming unverified certifications, testing labs, or warranties.
 */
export function ProductReviewPrinciples() {
  return (
    <section
      aria-label="Product Quality and Responsible Innovation"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker={REVIEW_PRINCIPLES_CONTENT.kicker}
            title={REVIEW_PRINCIPLES_CONTENT.title}
            description={REVIEW_PRINCIPLES_CONTENT.description}
            align="center"
            accent="gold"
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {REVIEW_PRINCIPLES_CONTENT.principles.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.035}>
              <article className="flex h-full flex-col rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)]/75 p-6">
                <div className="flex items-center justify-between gap-3">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] tabular-nums text-[var(--color-text-muted)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-medium text-[var(--color-text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {item.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className="mt-10 text-center">
          <p className="mx-auto max-w-[70ch] text-xs leading-relaxed text-[var(--color-text-muted)]">
            {REVIEW_PRINCIPLES_CONTENT.disclaimer}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
