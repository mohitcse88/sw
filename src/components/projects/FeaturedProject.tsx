import { ArrowRight, Box } from 'lucide-react';
import { TechnologyTags } from './TechnologyTags';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { FEATURED_PROJECT_SLUG, getProjectBySlug } from '@/src/constants/projects';
import { useAppRouter } from '@/src/context/RouterContext';

export function FeaturedProject() {
  const { navigate } = useAppRouter();
  const project = getProjectBySlug(FEATURED_PROJECT_SLUG);

  if (!project) return null;

  return (
    <section
      aria-labelledby="featured-project-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="mb-10 max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-[var(--color-accent-gold)] uppercase">
            Featured Concept
          </p>
          <h2
            id="featured-project-heading"
            className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-4xl"
          >
            Innovation in focus.
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid grid-cols-1 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-deep-space)] lg:grid-cols-12">
            {/* Large cinematic visual */}
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border-subtle)] bg-[#06090F] lg:col-span-7 lg:aspect-auto lg:min-h-[420px] lg:border-r lg:border-b-0">
              <img
                src={project.thumbnail}
                alt={project.thumbnailAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06090F]/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#06090F]/45"
              />
              {project.modelId && (
                <div className="absolute left-5 bottom-5 inline-flex items-center gap-2 rounded-[var(--radius-xs)] border border-white/15 bg-[#04070D]/85 px-3 py-1.5 text-xs font-medium text-[var(--color-text-primary)]">
                  <Box className="h-3.5 w-3.5 text-[var(--color-accent-cyan)]" aria-hidden="true" />
                  Includes Interactive 3D Inspection
                </div>
              )}
            </div>

            {/* Structured details */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] text-[var(--color-accent-cyan)] uppercase">
                  {project.category}
                  <span aria-hidden="true" className="mx-2 text-[var(--color-text-muted)]">
                    ·
                  </span>
                  <span className="text-[var(--color-text-muted)]">{project.status}</span>
                </p>

                <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  {project.fullDescription}
                </p>

                <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-5">
                  <p className="mb-2 text-[11px] font-medium tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
                    Key Concepts Explored
                  </p>
                  <TechnologyTags tags={project.technologies} />
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  onClick={() => navigate(`/projects/${project.slug}`)}
                >
                  View Project Details
                </Button>
                <Button
                  variant="minimal"
                  size="md"
                  onClick={() => navigate('/innovation#technology-studio')}
                >
                  Open 3D Studio
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
