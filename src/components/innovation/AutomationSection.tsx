import { Reveal } from '@/src/components/motion/Reveal';
import { Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import { INNOVATION_ASSETS } from '@/src/constants/innovation';

const AUTOMATION_DOMAINS = [
  {
    title: 'Smart Control Systems',
    detail: 'Condition-based responses translating sensor readings into predictable device behavior.',
  },
  {
    title: 'Robotic Processes',
    detail: 'Repeatable, precision tabletop movement concepts exploring mechanical coordination.',
  },
  {
    title: 'Environmental Automation',
    detail: 'Automated monitoring and lighting/ventilation concept experiments.',
  },
  {
    title: 'Software-Enabled Workflows',
    detail: 'Connecting digital rules with practical everyday operations.',
  },
] as const;

/**
 * Section 11 — Intelligent Automation editorial showcase.
 */
export function AutomationSection() {
  return (
    <section
      id="domain-automation"
      aria-label="Intelligent Automation"
      className="relative scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <ImageOverlay
              src={INNOVATION_ASSETS.roboticsArm}
              alt={INNOVATION_ASSETS.roboticsArmAlt}
              aspectRatio="4/3"
              treatment="subtle-vignette"
              zoomOnHover
            />
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeading
              kicker="INTELLIGENT AUTOMATION"
              title="Transforming repetitive tasks through engineering."
              description="Automation combines software logic, sensing, electronics, and mechanical execution so people can focus on creative, higher-judgment work."
              accent="cyan"
            />

            <div className="mt-8 border-t border-[var(--color-border-subtle)]">
              {AUTOMATION_DOMAINS.map((domain, idx) => (
                <div
                  key={domain.title}
                  className="grid grid-cols-1 gap-1 border-b border-[var(--color-border-subtle)] py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <p className="flex items-center gap-2.5 text-sm font-medium text-[var(--color-text-primary)] sm:col-span-5">
                    <span className="font-mono text-xs tabular-nums text-[var(--color-accent-cyan)]">
                      0{idx + 1}
                    </span>
                    <span>{domain.title}</span>
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:col-span-7">
                    {domain.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
