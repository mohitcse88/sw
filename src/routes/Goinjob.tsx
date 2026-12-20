import {
  CareerOpportunities,
  EcosystemConnection,
  EmployerJourney,
  EmployerSolutions,
  EmploymentAudienceTabs,
  EmploymentCategories,
  EmploymentChallenges,
  GoinjobCTA,
  GoinjobFAQ,
  GoinjobHero,
  GoinjobIntroduction,
  GoinjobVision,
  JobSeekerJourney,
  LocalEmploymentNetwork,
} from '@/src/components/goinjob';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, SectionHeading } from '@/src/components/ui';
import { getRouteDefinition } from '@/src/constants/routes';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';

export function Goinjob() {
  const route = getRouteDefinition('/goinjob')!;
  useDocumentTitle({
    title: route.metaTitle,
    description: route.metaDescription,
  });

  return (
    <div className="bg-[var(--color-bg-deep-space)]">
      {/* Section 1: Hero */}
      <GoinjobHero />

      {/* Section 2: Introduction */}
      <GoinjobIntroduction />

      {/* Section 3: Challenges */}
      <EmploymentChallenges />

      {/* Section 4: Interactive Audiences */}
      <EmploymentAudienceTabs />

      {/* Section 5: Connected Employment Journeys */}
      <section
        aria-label="How Goinjob Connections Work"
        className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
      >
        <Container>
          <Reveal>
            <SectionHeading
              kicker="HOW IT WORKS"
              title="Structured paths for candidates and employers."
              description="Clear, human-centered steps designed to keep expectations transparent from first discovery through independent employer hiring decisions."
              align="center"
              accent="cyan"
            />
          </Reveal>

          <div className="mt-14 space-y-14">
            <JobSeekerJourney />
            <div className="border-t border-[var(--color-border-subtle)] pt-14">
              <EmployerJourney />
            </div>
          </div>
        </Container>
      </section>

      {/* Section 6: Illustrative Categories */}
      <EmploymentCategories />

      {/* Section 7: Conceptual Local Employment Network */}
      <LocalEmploymentNetwork />

      {/* Section 8: Employer Solutions */}
      <EmployerSolutions />

      {/* Section 9: Career Opportunities */}
      <CareerOpportunities />

      {/* Section 10: Ecosystem Connection */}
      <EcosystemConnection />

      {/* Section 11: Vision */}
      <GoinjobVision />

      {/* Section 12: FAQ */}
      <GoinjobFAQ />

      {/* Section 13: Closing CTA */}
      <GoinjobCTA />
    </div>
  );
}
