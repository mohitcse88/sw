import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import { DEVELOPMENT_TIMELINE_STAGES } from '@/src/constants/projects';

export function ProjectDevelopmentTimeline() {
  return (
    <section
      aria-labelledby="project-timeline-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-[var(--color-accent-cyan)] uppercase">
            Development Process
          </p>
          <h2
            id="project-timeline-heading"
            className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-4xl"
          >
            Every creation begins with a question.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
            A conceptual learning pathway showing how ideas mature through structured curiosity,
            design thinking, experimentation, and thoughtful revision.
          </p>
        </Reveal>

        {/* Horizontal stepped timeline on large screens, crisp vertical sequence on smaller screens */}
        <div className="relative mt-14">
          {/* Connecting baseline on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-0 left-0 hidden h-px bg-[var(--color-border-subtle)] lg:block"
          />

          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-7 lg:gap-4">
            {DEVELOPMENT_TIMELINE_STAGES.map((stage, index) => (
              <Reveal key={stage.step} delay={index * 0.04} className="relative flex flex-col">
                <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-5">
                  <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--color-border-strong)] bg-[var(--color-bg-dark-navy)] font-mono text-xs font-semibold tabular-nums text-[var(--color-accent-cyan)]">
                    {stage.step}
                  </span>
                  <div className="lg:pt-1">
                    <h3 className="font-display text-sm font-semibold leading-snug text-[var(--color-text-primary)]">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      {stage.summary}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
