import { ProjectCard } from './ProjectCard';
import { Container } from '@/src/components/ui';
import { useAppRouter } from '@/src/context/RouterContext';
import type { ProjectItem } from '@/src/types/projects';

interface RelatedProjectsProps {
  projects: readonly ProjectItem[];
}

export function RelatedProjects({ projects }: RelatedProjectsProps) {
  const { navigate } = useAppRouter();

  if (projects.length === 0) return null;

  return (
    <section
      aria-labelledby="related-projects-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20"
    >
      <Container>
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-[var(--color-accent-cyan)] uppercase">
            Continue Exploring
          </p>
          <h2
            id="related-projects-heading"
            className="mt-3 font-display text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-3xl"
          >
            Related concepts.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((item) => (
            <ProjectCard
              key={item.id}
              project={item}
              onOpen={(slug) => navigate(`/projects/${slug}`)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
