import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import {
  CAREER_OPPORTUNITIES_CONTENT,
  GOINJOB_ASSETS,
  getGoinjobPlatformLink,
} from '@/src/constants/goinjob';
import { useAppRouter } from '@/src/context/RouterContext';

/**
 * Section 9 — Career exploration guidance for job seekers without CV uploads or personal data capture.
 */
export function CareerOpportunities() {
  const { navigate } = useAppRouter();
  const careersLink = getGoinjobPlatformLink('careers');

  const handleVisit = () => {
    if (careersLink.isExternal) {
      window.location.assign(careersLink.href);
    } else {
      navigate(careersLink.href);
    }
  };

  return (
    <section
      aria-label="Career Opportunities"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <ImageOverlay
              src={GOINJOB_ASSETS.seekersCareer}
              alt={GOINJOB_ASSETS.seekersCareerAlt}
              aspectRatio="4/3"
              treatment="subtle-vignette"
              zoomOnHover
            />
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeading
              kicker={CAREER_OPPORTUNITIES_CONTENT.kicker}
              title={CAREER_OPPORTUNITIES_CONTENT.title}
              description={CAREER_OPPORTUNITIES_CONTENT.description}
              accent="cyan"
            />

            <div className="mt-8 border-t border-[var(--color-border-subtle)]">
              {CAREER_OPPORTUNITIES_CONTENT.focusAreas.map((item, idx) => (
                <div
                  key={item.title}
                  className="flex items-baseline gap-4 border-b border-[var(--color-border-subtle)] py-4"
                >
                  <span className="font-mono text-xs tabular-nums text-[#79B1DC]">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-medium text-[var(--color-text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4">
              <div>
                <Button
                  variant="secondary"
                  size="lg"
                  rightIcon={
                    careersLink.isExternal ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )
                  }
                  onClick={handleVisit}
                >
                  {CAREER_OPPORTUNITIES_CONTENT.ctaLabel}
                </Button>
              </div>
              <p className="max-w-[54ch] text-xs leading-relaxed text-[var(--color-text-muted)]">
                {CAREER_OPPORTUNITIES_CONTENT.privacyNote}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
