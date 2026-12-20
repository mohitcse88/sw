import { useState } from 'react';
import {
  AudienceJourneyTabs,
  BusinessInformationPanel,
  BusinessVerticalSection,
  EcosystemConnectionFlow,
  EcosystemHero,
  EcosystemOpportunityCTA,
  EcosystemOrbitalScene,
  EcosystemValueSection,
  InnovationTransition,
} from '@/src/components/ecosystem';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, SectionHeading } from '@/src/components/ui';
import {
  ECOSYSTEM_BUSINESSES,
  type EcosystemBusinessId,
} from '@/src/constants/ecosystem';
import { getRouteDefinition } from '@/src/constants/routes';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Business Ecosystem route (/ecosystem).
 * Phase 6: Complete interactive command-center overview uniting Swarnim Inotecs,
 * Swarnim Academy, Goinjob, and EasyToShop.
 */
export function Ecosystem() {
  const route = getRouteDefinition('/ecosystem')!;
  const prefersReduced = useReducedMotionPref();
  const [selectedId, setSelectedId] = useState<EcosystemBusinessId>('academy');

  useDocumentTitle({
    title: route.metaTitle,
    description: route.metaDescription,
  });

  const activeBusiness =
    ECOSYSTEM_BUSINESSES.find((item) => item.id === selectedId) ?? ECOSYSTEM_BUSINESSES[0];

  const handleScrollToInteractive = () => {
    const target = document.getElementById('interactive-ecosystem');
    target?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="flex flex-col">
      {/* Section 1 — Cinematic Ecosystem Hero */}
      <EcosystemHero onExploreClick={handleScrollToInteractive} />

      {/* Sections 2 & 3 — Interactive 3D-Perspective Orbital Ecosystem + Live Info Panel */}
      <section
        id="interactive-ecosystem"
        aria-label="Interactive Business Ecosystem Hub"
        className="scroll-mt-[var(--header-height)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
      >
        <Container>
          <Reveal>
            <SectionHeading
              kicker="Interactive Ecosystem Map"
              title="Explore the connected architecture."
              description="Select any venture to illuminate its relationship with Swarnim Inotecs and inspect its purpose, audience, focus areas, and dedicated destination."
              accent="cyan"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <EcosystemOrbitalScene
                businesses={ECOSYSTEM_BUSINESSES}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            </div>

            <div className="lg:col-span-6">
              <BusinessInformationPanel business={activeBusiness} />
            </div>
          </div>
        </Container>
      </section>

      {/* Sections 4, 5 & 6 — Detailed Vertical Showcases */}
      <BusinessVerticalSection />

      {/* Section 7 — How the Three Businesses Connect */}
      <EcosystemConnectionFlow />

      {/* Section 8 — Interactive Customer Journeys */}
      <AudienceJourneyTabs />

      {/* Section 9 — Strategic Ecosystem Value */}
      <EcosystemValueSection />

      {/* Section 10 — Cinematic Innovation Transition */}
      <InnovationTransition />

      {/* Section 11 — Collaboration & Opportunities */}
      <EcosystemOpportunityCTA />
    </div>
  );
}
