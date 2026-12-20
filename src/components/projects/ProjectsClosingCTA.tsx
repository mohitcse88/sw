import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { PROJECTS_ASSETS } from '@/src/constants/projects';
import { useAppRouter } from '@/src/context/RouterContext';

export function ProjectsClosingCTA() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-labelledby="projects-closing-heading"
      className="relative isolate overflow-hidden border-t border-[var(--color-border-subtle)] bg-[#04070D] py-24 sm:py-32"
    >
      <img
        src={PROJECTS_ASSETS.closingStudio}
        alt="Atmospheric dark engineering studio illuminated with subtle cyan accents."
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#04070D] via-[#04070D]/75 to-[#04070D]/85"
      />

      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
            Keep Building
          </p>
          <h2
            id="projects-closing-heading"
            className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-5xl"
          >
            Think differently.
            <br />
            Build something meaningful.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--color-text-secondary)]">
            Move seamlessly from foundational learning to interactive 3D system exploration across
            the Swarnim Inotecs ecosystem.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              onClick={() => navigate('/academy')}
            >
              Start Learning
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/innovation')}
            >
              Explore Innovation
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
