import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, SectionHeading } from '@/src/components/ui';
import { ECOSYSTEM_OPPORTUNITY_LINKS } from '@/src/constants/ecosystem';
import { useAppRouter } from '@/src/context/RouterContext';
import { cn } from '@/src/utils/cn';

const accentHover = {
  cyan: 'hover:border-[#7AD8F3]/45',
  blue: 'hover:border-[#79B1DC]/45',
  gold: 'hover:border-[#D4AF67]/45',
};

const accentIcon = {
  cyan: 'group-hover:text-[#7AD8F3]',
  blue: 'group-hover:text-[#79B1DC]',
  gold: 'group-hover:text-[#D4AF67]',
};

/**
 * Section 11 — Collaboration and Opportunities closing band on /ecosystem.
 */
export function EcosystemOpportunityCTA() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-label="Find your place in the ecosystem"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Collaboration & Opportunities"
            title="Find your place in the ecosystem."
            description="Choose the destination best aligned with your learning, career, product, or partnership goals."
            accent="gold"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ECOSYSTEM_OPPORTUNITY_LINKS.map((item) => (
            <a
              key={item.title}
              href={item.to}
              onClick={(e) => {
                e.preventDefault();
                navigate(item.to);
              }}
              className={cn(
                'group flex min-h-[168px] flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#0B1421] p-6 transition-[background-color,border-color] duration-[var(--duration-micro)] hover:bg-[var(--color-surface-hover)]',
                accentHover[item.accent]
              )}
            >
              <div>
                <h3 className="text-sm font-semibold leading-snug text-[var(--color-text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {item.description}
                </p>
              </div>
              <span
                className={cn(
                  'mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors',
                  accentIcon[item.accent]
                )}
              >
                <span>Continue</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-[var(--duration-micro)] group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
