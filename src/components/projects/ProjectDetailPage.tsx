import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { ProjectImageGallery } from './ProjectImageGallery';
import { ProjectModelViewer } from './ProjectModelViewer';
import { RelatedProjects } from './RelatedProjects';
import { TechnologyTags } from './TechnologyTags';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { ILLUSTRATIVE_DISCLAIMER, getRelatedProjects } from '@/src/constants/projects';
import { useAppRouter } from '@/src/context/RouterContext';
import type { ProjectItem } from '@/src/types/projects';

interface ProjectDetailPageProps {
  project: ProjectItem;
}

export function ProjectDetailPage({ project }: ProjectDetailPageProps) {
  const { queryParams, navigate } = useAppRouter();
  const relatedProjects = getRelatedProjects(project, 3);

  const returnFilterQuery = queryParams.get('from');
  const backHref = returnFilterQuery
    ? `/projects?${returnFilterQuery}#project-gallery`
    : '/projects#project-gallery';

  return (
    <div className="bg-[var(--color-bg-deep-space)]">
      {/* Detail Hero */}
      <section
        aria-labelledby="project-detail-title"
        className="relative isolate flex min-h-[68vh] w-full items-end overflow-hidden bg-[#04070D] pt-28 pb-14 sm:pt-36 sm:pb-20"
      >
        <img
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[var(--color-bg-deep-space)] via-[#04070D]/80 to-[#04070D]/60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#04070D]/95 via-[#04070D]/70 to-transparent"
        />

        <Container className="relative z-10">
          <div className="max-w-3xl">
            <button
              type="button"
              onClick={() => navigate(backHref)}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.1em] text-[var(--color-text-secondary)] uppercase transition-colors hover:text-[var(--color-accent-cyan)] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Projects
            </button>

            <p className="mt-6 text-xs font-medium tracking-[0.18em] text-[var(--color-accent-cyan)] uppercase">
              {project.category}
              <span aria-hidden="true" className="mx-2.5 text-[var(--color-text-muted)]">
                ·
              </span>
              <span className="text-[var(--color-accent-gold)]">{project.status}</span>
            </p>

            <h1
              id="project-detail-title"
              className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-5xl"
            >
              {project.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
              {project.fullDescription}
            </p>

            <div className="mt-6">
              <TechnologyTags tags={project.technologies} />
            </div>

            {project.isIllustrative && (
              <p className="mt-6 max-w-2xl border-t border-white/10 pt-4 text-xs leading-relaxed text-[var(--color-text-muted)]">
                {ILLUSTRATIVE_DISCLAIMER}
              </p>
            )}
          </div>
        </Container>
      </section>

      {/* Problem & Solution */}
      <section className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-7 sm:p-9 lg:col-span-6">
              <p className="text-[11px] font-medium tracking-[0.18em] text-[var(--color-accent-cyan)] uppercase">
                Problem or Learning Objective
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[var(--color-text-primary)]">
                Why this concept matters.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                {project.problemOrObjective}
              </p>
            </Reveal>

            <Reveal
              delay={0.08}
              className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-7 sm:p-9 lg:col-span-6"
            >
              <p className="text-[11px] font-medium tracking-[0.18em] text-[var(--color-accent-gold)] uppercase">
                Conceptual Architecture
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[var(--color-text-primary)]">
                How the pieces connect.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                {project.solutionConcept}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Optional On-Demand Interactive 3D Preview */}
      {project.modelId && (
        <section
          aria-labelledby="project-3d-section-heading"
          className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-16 sm:py-24"
        >
          <Container>
            <Reveal className="mb-8 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.2em] text-[var(--color-accent-cyan)] uppercase">
                Spatial Inspection
              </p>
              <h2
                id="project-3d-section-heading"
                className="mt-3 font-display text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-3xl"
              >
                Explore this architecture in three dimensions.
              </h2>
            </Reveal>
            <ProjectModelViewer modelId={project.modelId} projectTitle={project.title} />
          </Container>
        </section>
      )}

      {/* Development Story & Component Categories */}
      <section className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.2em] text-[var(--color-accent-cyan)] uppercase">
                Development Story
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
                Conceptual progression.
              </h2>
              <ol className="mt-8 divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
                {project.developmentStory.map((stage) => (
                  <li key={stage.phase} className="py-5">
                    <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--color-accent-cyan)] uppercase">
                      {stage.phase}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-[var(--color-text-primary)]">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {stage.description}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.2em] text-[var(--color-accent-cyan)] uppercase">
                System Layers
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
                High-level component categories.
              </h2>
              <p className="mt-2 text-xs text-[var(--color-text-muted)]">
                Conceptual overview only—no wiring diagrams, firmware code, or hazardous assembly
                instructions.
              </p>
              <div className="mt-7 grid grid-cols-1 gap-3">
                {project.componentCategories.map((category) => (
                  <div
                    key={category.name}
                    className="rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-4 sm:p-5"
                  >
                    <h3 className="font-display text-sm font-semibold text-[var(--color-text-primary)]">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      {category.role}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Visual Gallery */}
      <section
        aria-labelledby="project-gallery-images-heading"
        className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-16 sm:py-24"
      >
        <Container>
          <Reveal className="mb-8 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[var(--color-accent-cyan)] uppercase">
              Exploration Imagery
            </p>
            <h2
              id="project-gallery-images-heading"
              className="mt-3 font-display text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-3xl"
            >
              Visual references.
            </h2>
          </Reveal>
          <ProjectImageGallery images={project.galleryImages} projectTitle={project.title} />
        </Container>
      </section>

      {/* Learning Outcomes & Future Possibilities */}
      <section className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-7 sm:p-9">
              <p className="text-[11px] font-medium tracking-[0.18em] text-[var(--color-accent-cyan)] uppercase">
                Key Takeaways
              </p>
              <h2 className="mt-3 font-display text-xl font-semibold text-[var(--color-text-primary)] sm:text-2xl">
                Conceptual learning outcomes.
              </h2>
              <ul className="mt-6 space-y-3.5">
                {project.learningOutcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delay={0.08}
              className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-7 sm:p-9"
            >
              <p className="text-[11px] font-medium tracking-[0.18em] text-[var(--color-accent-gold)] uppercase">
                Looking Ahead
              </p>
              <h2 className="mt-3 font-display text-xl font-semibold text-[var(--color-text-primary)] sm:text-2xl">
                Future possibilities.
              </h2>
              <ul className="mt-6 space-y-3.5">
                {project.futurePossibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                  >
                    <Sparkles
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Ecosystem actions bar */}
          <div className="mt-10 flex flex-col justify-between gap-5 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="font-display text-lg font-semibold text-[var(--color-text-primary)]">
                Continue inside the Swarnim ecosystem.
              </h3>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                Return to the showcase or explore the related technology and education pillars.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                variant="secondary"
                size="md"
                leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
                onClick={() => navigate(backHref)}
              >
                Back to Projects
              </Button>
              <Button
                variant="primary"
                size="md"
                rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                onClick={() => navigate(project.relatedDomainRoute)}
              >
                {project.relatedDomainLabel}
              </Button>
              {project.relatedDomainRoute !== '/academy' && (
                <Button
                  variant="minimal"
                  size="md"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  onClick={() => navigate('/academy')}
                >
                  Swarnim Academy
                </Button>
              )}
            </div>
          </div>
        </Container>
      </section>

      <RelatedProjects projects={relatedProjects} />
    </div>
  );
}
