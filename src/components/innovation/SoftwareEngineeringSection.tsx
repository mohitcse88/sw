import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import { INNOVATION_ASSETS } from '@/src/constants/innovation';
import { useAppRouter } from '@/src/context/RouterContext';

const SOFTWARE_FOCUS = [
  'Programming',
  'Website development',
  'Application development',
  'Algorithms',
  'Software architecture concepts',
  'User interface development',
  'Practical software projects',
] as const;

/**
 * Section 5 — Software Engineering editorial deep dive.
 */
export function SoftwareEngineeringSection() {
  const { navigate } = useAppRouter();

  return (
    <section
      id="domain-software"
      aria-label="Software Engineering"
      className="relative scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              kicker="SOFTWARE ENGINEERING"
              title="Building the digital foundations of innovation."
              description="Software connects structured computational thinking, creativity, and problem-solving—forming the logic layer behind applications, connected devices, and modern engineering tools."
              accent="cyan"
            />

            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-[var(--color-border-subtle)] pt-6 sm:grid-cols-2">
              {SOFTWARE_FOCUS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-[var(--color-text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent-cyan)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button
                variant="secondary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => navigate('/academy')}
              >
                Explore Learning Opportunities
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <ImageOverlay
              src={INNOVATION_ASSETS.softwareEnv}
              alt={INNOVATION_ASSETS.softwareEnvAlt}
              aspectRatio="4/3"
              treatment="subtle-vignette"
              zoomOnHover
            />
            <p className="mt-3 text-xs text-[var(--color-text-muted)]">
              Illustrative development environment showing conceptual abstract interfaces.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
