import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, ImageOverlay } from '@/src/components/ui';
import { HOME_ASSETS } from '@/src/constants/home';
import { useAppRouter } from '@/src/context/RouterContext';

/**
 * Section 2 — Parent Company Introduction
 * Two-column editorial introduction smoothly transitioning from the dark hero.
 */
export function CompanyIntroduction() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-labelledby="company-intro-heading"
      className="relative border-t border-[var(--color-border-hairline)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[var(--color-accent-gold)]">
              THE PARENT COMPANY
            </p>
            <h2
              id="company-intro-heading"
              className="mt-4 type-section font-semibold text-[var(--color-text-primary)]"
            >
              Not just technology. Human possibility.
            </h2>
            <div className="mt-6 space-y-4 max-w-[58ch] type-body text-[var(--color-text-secondary)]">
              <p>
                Swarnim Inotecs is a technology-driven parent company connecting practical education, innovation, employment, and entrepreneurship.
              </p>
              <p>
                We believe technology should empower people to create, not simply consume.
              </p>
              <p>
                Our connected ecosystem aims to help students and innovators progress from discovering ideas to developing real-world solutions, building products, and exploring meaningful opportunities.
              </p>
            </div>
            <div className="mt-8">
              <Button
                variant="secondary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => navigate('/about')}
              >
                Discover Our Story
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <ImageOverlay
              src={HOME_ASSETS.astronautLab}
              alt="Young Indian engineer inspecting an articulated robotic arm inside a dark modern robotics laboratory"
              aspectRatio="16/9"
              treatment="subtle-vignette"
              zoomOnHover
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
