import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import {
  EMPLOYER_SOLUTIONS_CONTENT,
  GOINJOB_ASSETS,
  getGoinjobPlatformLink,
} from '@/src/constants/goinjob';
import { useAppRouter } from '@/src/context/RouterContext';

/**
 * Section 8 — Employer-facing corporate overview (target for Hero secondary CTA anchor).
 * Explicitly excludes unconfirmed SaaS/AI/ATS/payroll capabilities or hiring guarantees.
 */
export function EmployerSolutions() {
  const { navigate } = useAppRouter();
  const employerLink = getGoinjobPlatformLink('employers');

  const handleClick = () => {
    if (employerLink.isExternal) {
      window.location.assign(employerLink.href);
    } else {
      navigate(employerLink.href);
    }
  };

  return (
    <section
      id="employer-solutions"
      aria-label="Employer Solutions"
      className="relative scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              kicker={EMPLOYER_SOLUTIONS_CONTENT.kicker}
              title={EMPLOYER_SOLUTIONS_CONTENT.title}
              description={EMPLOYER_SOLUTIONS_CONTENT.description}
              accent="cyan"
            />

            <div className="mt-8 border-t border-[var(--color-border-subtle)]">
              {EMPLOYER_SOLUTIONS_CONTENT.audiences.map((item) => (
                <div
                  key={item.title}
                  className="border-b border-[var(--color-border-subtle)] py-4"
                >
                  <h3 className="text-sm font-medium text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4">
              <div>
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={
                    employerLink.isExternal ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )
                  }
                  onClick={handleClick}
                >
                  {EMPLOYER_SOLUTIONS_CONTENT.ctaLabel}
                </Button>
              </div>
              <p className="max-w-[58ch] text-xs leading-relaxed text-[var(--color-text-muted)]">
                {EMPLOYER_SOLUTIONS_CONTENT.disclaimer}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <ImageOverlay
              src={GOINJOB_ASSETS.employersHiring}
              alt={GOINJOB_ASSETS.employersHiringAlt}
              aspectRatio="4/3"
              treatment="subtle-vignette"
              zoomOnHover
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
