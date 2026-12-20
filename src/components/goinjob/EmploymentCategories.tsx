import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  ClipboardList,
  Code2,
  Cpu,
  Headphones,
  Layers,
  Megaphone,
  Store,
  Wrench,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, SectionHeading } from '@/src/components/ui';
import {
  OPPORTUNITY_CATEGORIES,
  getGoinjobPlatformLink,
  type CategoryIconId,
} from '@/src/constants/goinjob';
import { useAppRouter } from '@/src/context/RouterContext';

const CATEGORY_ICONS: Record<CategoryIconId, ComponentType<{ className?: string }>> = {
  cpu: Cpu,
  code: Code2,
  megaphone: Megaphone,
  headphones: Headphones,
  clipboard: ClipboardList,
  store: Store,
  layers: Layers,
  wrench: Wrench,
  briefcase: Briefcase,
};

/**
 * Section 6 — Clean 3-column grid of illustrative employment categories.
 * Strictly avoids fake vacancies, salaries, employers, counts, or availability claims.
 */
export function EmploymentCategories() {
  const { navigate } = useAppRouter();
  const browseLink = getGoinjobPlatformLink('careers');

  const handleBrowse = () => {
    if (browseLink.isExternal) {
      window.location.assign(browseLink.href);
    } else {
      navigate(browseLink.href);
    }
  };

  return (
    <section
      aria-label="Illustrative Employment Categories"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              kicker="ILLUSTRATIVE FIELDS"
              title="Opportunities across different fields."
              description="The categories below illustrate the breadth of employment areas people and businesses commonly explore—spanning applied technology, commercial operations, and skilled trades."
              accent="cyan"
            />
          </Reveal>

          <Reveal delay={0.08} className="shrink-0">
            <Button
              variant="secondary"
              size="md"
              rightIcon={
                browseLink.isExternal ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )
              }
              onClick={handleBrowse}
            >
              Browse Available Opportunities
            </Button>
          </Reveal>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-[var(--color-text-muted)]">
          Illustrative category overview only · Does not represent live job listings, current vacancy counts, or active hiring commitments.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {OPPORTUNITY_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.icon];
            return (
              <Reveal key={category.id} delay={index * 0.035}>
                <article className="group flex h-full flex-col rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]/70 p-6 transition-colors duration-[var(--duration-micro)] hover:border-[#79B1DC]/40 hover:bg-[var(--color-surface-elevated)]">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border border-[#79B1DC]/28 bg-[#79B1DC]/10 text-[#79B1DC] transition-colors group-hover:border-[#7AD8F3]/45 group-hover:text-[#7AD8F3]">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-[var(--color-text-muted)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-medium text-[var(--color-text-primary)]">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {category.summary}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
