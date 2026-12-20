import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import {
  EASYTOSHOP_ASSETS,
  TECH_COMPANY_CONTENT,
  getEasyToShopLink,
} from '@/src/constants/easytoshop';
import { useAppRouter } from '@/src/context/RouterContext';

/**
 * Section 9 — B2B collaboration section for technology companies and hardware innovators.
 */
export function TechnologyCompanySection() {
  const { navigate } = useAppRouter();
  const partnerLink = getEasyToShopLink('partnerships');

  const handleClick = () => {
    if (partnerLink.isExternal) {
      window.location.assign(partnerLink.href);
    } else {
      navigate(partnerLink.href);
    }
  };

  return (
    <section
      aria-label="For Technology Companies"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="order-2 lg:order-1 lg:col-span-5">
            <ImageOverlay
              src={EASYTOSHOP_ASSETS.aiCompute}
              alt={EASYTOSHOP_ASSETS.aiComputeAlt}
              aspectRatio="4/3"
              treatment="subtle-vignette"
              zoomOnHover
            />
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-7">
            <SectionHeading
              kicker={TECH_COMPANY_CONTENT.kicker}
              title={TECH_COMPANY_CONTENT.title}
              description={TECH_COMPANY_CONTENT.description}
              accent="cyan"
            />

            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[var(--color-border-subtle)] pt-6 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-gold)]">
                  Potential Collaboration Areas
                </h3>
                <ul className="mt-3.5 space-y-2 text-sm text-[var(--color-text-secondary)]">
                  {TECH_COMPANY_CONTENT.collaborationAreas.map((area) => (
                    <li key={area} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent-gold)]"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-cyan)]">
                  Participation Expectations
                </h3>
                <ul className="mt-3.5 space-y-2 text-sm text-[var(--color-text-secondary)]">
                  {TECH_COMPANY_CONTENT.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent-cyan)]"
                      />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-6 max-w-[62ch] text-xs leading-relaxed text-[var(--color-text-muted)]">
              {TECH_COMPANY_CONTENT.disclaimer}
            </p>

            <div className="mt-8">
              <Button
                variant="secondary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={handleClick}
              >
                {TECH_COMPANY_CONTENT.ctaLabel}
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
