import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, SectionHeading } from '@/src/components/ui';
import { ECOSYSTEM_CONNECTION_CONTENT } from '@/src/constants/goinjob';
import { useAppRouter } from '@/src/context/RouterContext';
import { cn } from '@/src/utils/cn';

/**
 * Section 10 — Positions Goinjob cleanly inside the Swarnim Inotecs ecosystem alongside
 * Swarnim Academy and EasyToShop, explicitly clarifying no automatic job placements.
 */
export function EcosystemConnection() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-label="Connection to Swarnim Inotecs Ecosystem"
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

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ECOSYSTEM_CONNECTION_CONTENT.pillars.map((pillar, idx) => {
            const isCurrent = 'isCurrent' in pillar && pillar.isCurrent;
            return (
              <Reveal key={pillar.id} delay={idx * 0.08}>
                <article
                  className={cn(
                    'flex h-full flex-col justify-between rounded-[var(--radius-md)] border p-7 transition-colors duration-[var(--duration-micro)]',
                    isCurrent
                      ? 'border-[#79B1DC]/55 bg-[var(--color-bg-tech-blue)]/80'
                      : 'border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]/75 hover:border-[var(--color-border-strong)]'
                  )}
                >
                  <div>
                    <p
                      className={cn(
                        'text-[11px] font-semibold uppercase tracking-[0.14em]',
                        isCurrent ? 'text-[var(--color-accent-cyan)]' : 'text-[var(--color-text-muted)]'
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
                        className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent-cyan)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]"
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

        <Reveal delay={0.14} className="mt-10 flex flex-col items-center gap-5 text-center">
          <p className="max-w-[64ch] text-xs leading-relaxed text-[var(--color-text-muted)]">
            {ECOSYSTEM_CONNECTION_CONTENT.disclaimer}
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
