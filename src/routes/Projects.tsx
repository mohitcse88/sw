import { useEffect } from 'react';
import {
  FeaturedProject,
  PracticalCreationIntro,
  ProjectDevelopmentTimeline,
  ProjectGallery,
  ProjectInquiryCTA,
  ProjectsClosingCTA,
  ProjectsHero,
  PrototypeToProductSection,
  SoftwareHardwareSplit,
  StudentInnovationShowcase,
} from '@/src/components/projects';
import { getRouteDefinition } from '@/src/constants/routes';
import { useAppRouter } from '@/src/context/RouterContext';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';

export function Projects() {
  const { location } = useAppRouter();
  const route = getRouteDefinition('/projects')!;

  useDocumentTitle({
    title: route.metaTitle,
    description: route.metaDescription,
  });

  useEffect(() => {
    if (location.hash === '#project-gallery') {
      const timer = window.setTimeout(() => {
        document.getElementById('project-gallery')?.scrollIntoView({
          behavior: 'auto',
          block: 'start',
        });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash]);

  return (
    <div className="bg-[var(--color-bg-deep-space)]">
      <ProjectsHero />
      <PracticalCreationIntro />
      <ProjectGallery />
      <FeaturedProject />
      <ProjectDevelopmentTimeline />
      <SoftwareHardwareSplit />
      <StudentInnovationShowcase />
      <PrototypeToProductSection />
      <ProjectInquiryCTA />
      <ProjectsClosingCTA />
    </div>
  );
}
