import { ArrowRight, MessageSquare } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { useAppRouter } from '@/src/context/RouterContext';

export function ProjectInquiryCTA() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-labelledby="project-inquiry-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 sm:py-24"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-8 rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-bg-dark-navy)] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[var(--color-accent-cyan)] uppercase">
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                Collaboration &amp; Dialogue
              </div>
              <h2
                id="project-inquiry-heading"
                className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-[var(--color-text-primary)] sm:text-3xl"
              >
                Have an idea worth exploring?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                Educators, engineering teams, and curious builders interested in collaborative
                learning concepts or future prototype showcases can reach out directly through our
                contact desk.
              </p>
            </div>

            <div className="shrink-0">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                onClick={() => navigate('/contact?inquiry=innovation')}
              >
                Discuss Your Project
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
