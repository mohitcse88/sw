import { ArrowRight, Code2, Workflow } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import { TECHNOLOGY_AREAS } from '@/src/constants/home';
import { useAppRouter } from '@/src/context/RouterContext';
import { cn } from '@/src/utils/cn';

/**
 * Section 7 — Innovation & Technology
 * Asymmetric bento-style editorial grid covering all 8 technology focus areas.
 */
export function TechnologyOverview() {
  const { navigate } = useAppRouter();

  const accentText = {
    cyan: 'text-[var(--color-accent-cyan)]',
    gold: 'text-[var(--color-accent-gold)]',
    amber: 'text-[var(--color-accent-amber)]',
  };

  return (
    <section
      aria-label="Innovation and Technology"
      className="relative border-t border-[var(--color-border-hairline)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              kicker="TECHNOLOGY & INNOVATION"
              title="Engineering the possibilities of tomorrow."
              description="Eight core disciplines connecting intelligent software, precision hardware, connected systems, and product development."
              accent="cyan"
            />
          </Reveal>

          <Button
            variant="secondary"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => navigate('/innovation')}
            className="self-start lg:self-auto"
          >
            Explore Our Technology
          </Button>
        </div>

        {/* Asymmetric 12-Column Editorial Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {TECHNOLOGY_AREAS.map((area, idx) => {
            const isWide = area.layoutSpan === 'wide';
            const colSpan = isWide ? 'md:col-span-2 lg:col-span-8' : 'md:col-span-1 lg:col-span-4';

            if (area.image) {
              return (
                <Reveal key={area.id} delay={idx * 0.04} className={colSpan}>
                  <a
                    href="/innovation"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/innovation');
                    }}
                    className="group relative block h-full min-h-[280px] overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] transition-colors duration-[var(--duration-component)] hover:border-[var(--color-border-strong)]"
                  >
                    <ImageOverlay
                      src={area.image}
                      alt={area.alt ?? area.name}
                      aspectRatio={isWide ? '16/9' : '4/3'}
                      treatment="cinematic-bottom"
                      zoomOnHover
                      className="h-full rounded-none border-0"
                    >
                      <div className="flex h-full flex-col justify-end p-6 md:p-8">
                        <p className={cn('text-[11px] font-semibold tracking-[0.1em] uppercase', accentText[area.accent])}>
                          Technology Focus
                        </p>
                        <h3 className="mt-2 text-xl md:text-2xl font-semibold tracking-tight text-[var(--color-text-primary)]">
                          {area.name}
                        </h3>
                        <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[var(--color-text-secondary)]">
                          {area.description}
                        </p>
                      </div>
                    </ImageOverlay>
                  </a>
                </Reveal>
              );
            }

            // Intentional refined typographic cards for Software Engineering & Automation
            const Icon = area.id === 'software' ? Code2 : Workflow;
            return (
              <Reveal key={area.id} delay={idx * 0.04} className={colSpan}>
                <a
                  href="/innovation"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/innovation');
                  }}
                  className="group flex h-full min-h-[260px] flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-6 md:p-8 transition-[background-color,border-color] duration-[var(--duration-component)] hover:border-[var(--color-accent-cyan-border)] hover:bg-[var(--color-surface-hover)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] text-[var(--color-accent-cyan)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-[var(--color-text-muted)] transition-transform duration-[var(--duration-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--color-accent-cyan)]" />
                  </div>
                  <div className="mt-8">
                    <p className={cn('text-[11px] font-semibold tracking-[0.1em] uppercase', accentText[area.accent])}>
                      Core Discipline
                    </p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--color-text-primary)]">
                      {area.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {area.description}
                    </p>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
