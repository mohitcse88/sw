import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import { HOME_ASSETS, STUDIO_ARCHITECTURE_SPECS } from '@/src/constants/home';
import { useAppRouter } from '@/src/context/RouterContext';

/**
 * Section 8 — Interactive Technology Studio Preview
 * Dedicated architectural viewport preparing for Phase 11 interactive 3D models.
 * Intentionally presents an honest high-resolution static render with zero nonfunctional 3D controls.
 */
export function TechnologyStudioPreview() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-label="Technology Studio Preview"
      className="relative border-t border-[var(--color-border-hairline)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              kicker="Technology Studio Preview"
              title="Ideas take shape."
              description="Explore how software, hardware, electronics, and intelligent systems come together in real-world engineering."
              accent="gold"
            />

            <div className="mt-8 border-t border-[var(--color-border-subtle)] pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                Prepared 3D Architecture · Phase 11
              </p>
              <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
                {STUDIO_ARCHITECTURE_SPECS.map((spec) => (
                  <div key={spec.label} className="border-b border-[var(--color-border-hairline)] pb-3">
                    <dt className="text-xs font-semibold text-[var(--color-text-primary)]">
                      {spec.label}
                    </dt>
                    <dd className="mt-0.5 text-[11.5px] text-[var(--color-text-muted)]">
                      {spec.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8">
              <Button
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => navigate('/innovation#technology-studio')}
              >
                Open Interactive 3D Studio
              </Button>
            </div>
          </Reveal>

          {/* Dedicated Static Studio Viewport Container (Ready for Phase 11 WebGL / R3F mount) */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div
              data-studio-host="autonomous-drone-preview"
              className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[#070B12]"
            >
              <ImageOverlay
                src={HOME_ASSETS.studioDrone}
                alt="High-resolution conceptual studio render of a carbon-fiber autonomous research drone prepared for future interactive 3D inspection"
                aspectRatio="16/9"
                treatment="subtle-vignette"
                className="rounded-none border-0"
              />
              <div className="flex flex-col gap-2 border-t border-[var(--color-border-hairline)] bg-[#090F19] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-medium text-[var(--color-text-primary)]">
                  Conceptual Autonomous Drone Study
                </p>
                <p className="font-mono text-[11px] text-[var(--color-accent-cyan)]">
                  Lightweight preview · Interactive 3D studio live
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
