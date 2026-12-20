import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, SectionHeading } from '@/src/components/ui';
import { ECOSYSTEM_PILLARS } from '@/src/constants/innovation';
import { useAppRouter } from '@/src/context/RouterContext';

/**
 * Section 15 — Explains how technology connects Swarnim Academy, EasyToShop, and Goinjob.
 */
export function EcosystemConnections() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-label="Innovation Within the Ecosystem"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker="SWARNIM INOTECS ECOSYSTEM"
            title="Connecting education, creation, and opportunity."
            description="Technology links all three business verticals inside Swarnim Inotecs—without guaranteeing commercialization or employment outcomes."
            align="center"
            accent="gold"
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ECOSYSTEM_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.id} delay={idx * 0.08}>
              <article className="flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]/75 p-7 transition-colors hover:border-[var(--color-border-strong)]">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-cyan)]">
                    {pillar.role}
                  </p>
                  <h3 className="mt-3 text-xl font-medium text-[var(--color-text-primary)]">
                    {pillar.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {pillar.description}
                  </p>
                </div>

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
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14} className="mt-10 text-center">
          <Button
            variant="secondary"
            size="lg"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => navigate('/ecosystem')}
          >
            Explore Our Business Ecosystem
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
