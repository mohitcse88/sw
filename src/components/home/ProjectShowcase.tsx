import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import {
  Button,
  Container,
  ImageOverlay,
  SectionHeading,
  SegmentedControl,
} from '@/src/components/ui';
import {
  ILLUSTRATIVE_PROJECTS,
  PROJECT_CONCEPT_CATEGORIES,
  type ProjectConceptCategory,
} from '@/src/constants/home';
import { useAppRouter } from '@/src/context/RouterContext';

const CATEGORY_OPTIONS = PROJECT_CONCEPT_CATEGORIES.map((category) => ({
  value: category,
  label: category,
}));

/**
 * Section 9 — Projects & Student Creations
 * Displays clearly labeled illustrative engineering concepts—zero fabricated student names, awards, outcomes, or sales.
 */
export function ProjectShowcase() {
  const { navigate } = useAppRouter();
  const [selectedCategory, setSelectedCategory] = useState<ProjectConceptCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? ILLUSTRATIVE_PROJECTS
      : ILLUSTRATIVE_PROJECTS.filter((item) => item.category === selectedCategory);

  return (
    <section
      aria-label="Projects and Student Creations"
      className="relative border-t border-[var(--color-border-hairline)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              kicker="Projects & Student Creations"
              title="Built with curiosity. Driven by innovation."
              description="Illustrative concept categories representing the types of robotics, drone, electronics, and IoT systems explored within the ecosystem."
              accent="gold"
            />
          </Reveal>

          <SegmentedControl
            ariaLabel="Filter project concepts"
            options={CATEGORY_OPTIONS}
            value={selectedCategory}
            onChange={setSelectedCategory}
          />
        </div>

        <p className="mt-6 text-xs text-[var(--color-text-muted)]">
          Note: The items below are illustrative concept studies, not attributed student deployments or commercial listings.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] transition-[background-color,border-color] duration-[var(--duration-component)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-hover)]"
            >
              <div className="overflow-hidden border-b border-[var(--color-border-hairline)]">
                <ImageOverlay
                  src={project.image}
                  alt={project.alt}
                  aspectRatio="16/9"
                  treatment="subtle-vignette"
                  zoomOnHover
                  className="rounded-none border-0"
                />
              </div>

              <div className="flex flex-col justify-between p-6 md:p-8">
                <div>
                  <p className="text-xs font-medium text-[var(--color-accent-gold)]">
                    Illustrative Concept · {project.category}
                  </p>
                  <h3 className="mt-2 type-card-title font-semibold text-[var(--color-text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href="/projects"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/projects');
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent-cyan)] transition-colors hover:text-[var(--color-accent-cyan-hover)]"
                  >
                    <span>Explore Projects Destination</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-[var(--duration-micro)] group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-start">
          <Button
            variant="secondary"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => navigate('/projects')}
          >
            Explore Projects
          </Button>
        </div>
      </Container>
    </section>
  );
}
