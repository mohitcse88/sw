import { Reveal } from '@/src/components/motion/Reveal';
import { Container, SectionHeading } from '@/src/components/ui';
import { ECOSYSTEM_VALUES } from '@/src/constants/ecosystem';

/**
 * Section 9 — Strategic Business Ecosystem Value
 * Editorial hairline grid communicating why connecting education, employment, and innovation matters.
 */
export function EcosystemValueSection() {
  return (
    <section
      aria-label="Business Ecosystem Value"
      className="border-t border-[var(--color-border-subtle)] bg-[#0B1421] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Strategic Purpose"
            title="More than individual businesses. A connected vision."
            description="Bringing practical education, technical careers, and original product innovation into one coordinated ecosystem creates durable value beyond isolated programs."
            accent="cyan"
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {ECOSYSTEM_VALUES.map((value, idx) => (
            <Reveal key={value.index} delay={idx * 0.04}>
              <article className="h-full border-t border-[var(--color-border-subtle)] pt-5">
                <p className="font-mono text-xs text-[var(--color-accent-gold)] tabular-nums">
                  {value.index}
                </p>
                <h3 className="mt-2.5 text-base font-semibold text-[var(--color-text-primary)]">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {value.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
