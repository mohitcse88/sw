import {
  CareerCulture,
  CareerDomainExplorer,
  CareerInterestCTA,
  CareerPhilosophy,
  CareersHero,
  GoinjobConnection,
  JobOpportunityList,
} from '@/src/components/careers';
import { getRouteDefinition } from '@/src/constants/routes';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';

export function Careers() {
  const route = getRouteDefinition('/careers')!;

  useDocumentTitle({
    title: route.metaTitle,
    description: route.metaDescription,
  });

  return (
    <div className="bg-[#05080F]">
      <CareersHero />
      <CareerPhilosophy />
      <CareerCulture />
      <CareerDomainExplorer />
      <JobOpportunityList />
      <GoinjobConnection />
      <CareerInterestCTA />
    </div>
  );
}
