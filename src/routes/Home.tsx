import { CinematicHero } from '@/src/components/hero';
import {
  BusinessVerticalShowcase,
  CompanyIntroduction,
  CompanyPurpose,
  EcosystemOverview,
  FutureExploration,
  InnovationJourney,
  MissionVisionSection,
  OpportunitySection,
  ProjectShowcase,
  TechnologyOverview,
  TechnologyStudioPreview,
} from '@/src/components/home';
import { getRouteDefinition } from '@/src/constants/routes';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';

/**
 * Home route entry point (/).
 * Phase 4: Complete detailed Swarnim Inotecs corporate homepage built as a
 * continuous visual narrative following the preserved Phase 3 CinematicHero.
 */
export function Home() {
  const route = getRouteDefinition('/')!;

  useDocumentTitle({
    title: route.metaTitle,
    description: route.metaDescription,
  });

  return (
    <div className="flex flex-col">
      {/* Section 1 — Preserved Three-Slide Cinematic Hero */}
      <CinematicHero />

      {/* Section 2 — Parent Company Introduction */}
      <CompanyIntroduction />

      {/* Section 3 — Why We Exist */}
      <CompanyPurpose />

      {/* Section 4 — Interactive Business Ecosystem */}
      <EcosystemOverview />

      {/* Section 5 — Three Business Verticals */}
      <BusinessVerticalShowcase />

      {/* Section 6 — How Our Ecosystem Works */}
      <InnovationJourney />

      {/* Section 7 — Innovation & Technology */}
      <TechnologyOverview />

      {/* Section 8 — Interactive Technology Studio Preview */}
      <TechnologyStudioPreview />

      {/* Section 9 — Projects & Student Creations */}
      <ProjectShowcase />

      {/* Section 10 — Mission & Vision */}
      <MissionVisionSection />

      {/* Section 11 — Cinematic Future Exploration */}
      <FutureExploration />

      {/* Section 12 — Opportunities & Collaboration */}
      <OpportunitySection />
    </div>
  );
}
