import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { PROJECTS_ASSETS } from '@/src/constants/projects';
import { useAppRouter } from '@/src/context/RouterContext';

const FUTURE_SHOWCASE_POINTS = [
  'Only documented, reviewed, and explicitly authorized student work will be featured in future releases.',
  'No personal student details, contact records, or unverified achievement metrics are published publicly.',
  'Projects will highlight engineering curiosity, process reflection, and collaborative problem solving.',
] as const;

export function StudentInnovationShowcase() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-labelledby="student-innovation-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 sm:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <figure className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={PROJECTS_ASSETS.humanoidRobotics}
                  alt="Conceptual matte-titanium humanoid robotics study inside a dark studio."
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-[var(--color-border-subtle)] px-5 py-3.5 text-xs text-[var(--color-text-muted)]">
                Future authorized student creations will be curated with respect for creator
                permission and clarity.
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.2em] text-[var(--color-accent-gold)] uppercase">
              Student Creation Vision
            </p>
            <h2
              id="student-innovation-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-4xl"
            >
              Young minds. Original ideas.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--color-text-secondary)]">
              As Swarnim Academy grows, this portfolio architecture is built to welcome authentic
              software tools, robotics studies, electronics experiments, and creative prototypes
              developed by learners—presented responsibly and transparently.
            </p>

            <ul className="mt-7 space-y-3 border-t border-[var(--color-border-subtle)] pt-6">
              {FUTURE_SHOWCASE_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                >
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                onClick={() => navigate('/academy')}
              >
                Explore Swarnim Academy
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
