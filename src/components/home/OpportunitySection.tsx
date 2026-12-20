import { ArrowRight, Briefcase, Building2, Cpu, GraduationCap, Handshake } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, SectionHeading } from '@/src/components/ui';
import { OPPORTUNITY_PATHWAYS } from '@/src/constants/home';
import { useAppRouter } from '@/src/context/RouterContext';
import { cn } from '@/src/utils/cn';

const PATHWAY_ICONS = {
  'students-parents': GraduationCap,
  'schools-institutions': Building2,
  'job-seekers-employers': Briefcase,
  'innovators-companies': Cpu,
  'business-partners': Handshake,
};

const accentText = {
  cyan: 'text-[var(--color-accent-cyan)]',
  gold: 'text-[var(--color-accent-gold)]',
  amber: 'text-[var(--color-accent-amber)]',
};

const accentBorderHover = {
  cyan: 'hover:border-[var(--color-accent-cyan-border)]',
  gold: 'hover:border-[var(--color-accent-gold-border)]',
  amber: 'hover:border-[var(--color-accent-amber-border)]',
};

/**
 * Section 12 — Opportunities & Collaboration
 * Audience-specific pathways linking directly to the relevant dedicated pages.
 */
export function OpportunitySection() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-label="Opportunities and Collaboration"
      className="border-t border-[var(--color-border-hairline)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Opportunities & Collaboration"
            title="Let's build what comes next."
            description="Select the pathway most relevant to your goals across education, institutions, careers, innovation, or strategic collaboration."
            accent="cyan"
          />
        </Reveal>

        <div className="mt-14 divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
          {OPPORTUNITY_PATHWAYS.map((pathway) => {
            const Icon = PATHWAY_ICONS[pathway.id];
            return (
              <a
                key={pathway.id}
                href={pathway.to}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(pathway.to);
                }}
                className={cn(
                  'group grid grid-cols-1 items-center gap-4 px-2 py-6 md:grid-cols-12 md:gap-6 md:px-4 transition-[background-color,border-color] duration-[var(--duration-micro)] hover:bg-[var(--color-surface-elevated)]/70',
                  accentBorderHover[pathway.accent]
                )}
              >
                <div className="flex items-center gap-4 md:col-span-4">
                  <div
                    className={cn(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]',
                      accentText[pathway.accent]
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base md:text-lg font-semibold text-[var(--color-text-primary)]">
                    {pathway.title}
                  </h3>
                </div>

                <p className="text-sm text-[var(--color-text-secondary)] md:col-span-5">
                  {pathway.description}
                </p>

                <div className="flex items-center md:justify-end gap-2 text-sm font-medium text-[var(--color-text-primary)] md:col-span-3 transition-colors group-hover:text-[var(--color-accent-cyan)] whitespace-nowrap">
                  <span>{pathway.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-[var(--duration-micro)] group-hover:translate-x-1" />
                </div>
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
