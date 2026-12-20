import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import { ILLUSTRATIVE_PROJECT_AREAS } from '@/src/constants/innovation';
import { useAppRouter } from '@/src/context/RouterContext';

/**
 * Section 14 — Curated preview of illustrative innovation project areas linking to /projects.
 */
export function InnovationProjectGallery() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-label="Innovation Projects"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              kicker="PROJECTS & CREATIONS"
              title="Technology becomes meaningful when it solves problems."
              description="Representative areas illustrating how software, electronics, robotics, and automation concepts can converge into hands-on projects."
              accent="cyan"
            />
          </Reveal>

          <Reveal delay={0.08} className="shrink-0">
            <Button
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate('/projects')}
            >
              View Projects
            </Button>
          </Reveal>
        </div>

        <p className="mt-6 text-xs text-[var(--color-text-muted)]">
          Illustrative project domains only—no individual student or commercial production claims are implied.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ILLUSTRATIVE_PROJECT_AREAS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.045}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] transition-colors hover:border-[var(--color-accent-cyan)]/40">
                <ImageOverlay
                  src={project.image}
                  alt={project.imageAlt}
                  aspectRatio="4/3"
                  treatment="cinematic-bottom"
                  zoomOnHover
                  className="rounded-none border-x-0 border-t-0"
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.06em] text-[var(--color-accent-cyan)]">
                      {project.domain} · Illustrative
                    </p>
                    <h3 className="mt-2 text-lg font-medium text-[var(--color-text-primary)]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {project.purpose}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
