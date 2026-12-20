import { useEffect } from 'react';
import { ProjectDetailPage } from '@/src/components/projects';
import { getProjectBySlug } from '@/src/constants/projects';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { NotFound } from '@/src/routes/NotFound';

interface ProjectDetailProps {
  slug: string;
}

export function ProjectDetail({ slug }: ProjectDetailProps) {
  const project = getProjectBySlug(slug);

  useDocumentTitle({
    title: project
      ? `${project.title} | Projects | Swarnim Inotecs`
      : 'Project Not Found | Swarnim Inotecs',
    description:
      project?.shortDescription ??
      'Explore illustrative engineering concepts and student creation pathways at Swarnim Inotecs.',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return <NotFound />;
  }

  return <ProjectDetailPage project={project} />;
}
