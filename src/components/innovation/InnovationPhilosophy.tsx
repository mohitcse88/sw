import { ParallaxFrame } from '@/src/components/motion/ParallaxFrame';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import { INNOVATION_ASSETS, PHILOSOPHY_CONTENT } from '@/src/constants/innovation';

/**
 * Section 2 — Editorial innovation philosophy framed around Understand, Experiment, and Create.
 */
export function InnovationPhilosophy() {
  return (
    <section
      aria-label="Our Innovation Philosophy"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              kicker={PHILOSOPHY_CONTENT.kicker}
              title={PHILOSOPHY_CONTENT.title}
              description={PHILOSOPHY_CONTENT.description}
              accent="cyan"
            />

            <div className="mt-8 border-t border-[var(--color-border-subtle)]">
              {PHILOSOPHY_CONTENT.pillars.map((pillar) => (
                <div
                  key={pillar.index}
                  className="grid grid-cols-1 gap-1.5 border-b border-[var(--color-border-subtle)] py-5 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="flex items-center gap-3 sm:col-span-4">
                    <span className="font-mono text-xs tabular-nums text-[var(--color-accent-cyan)]">
                      {pillar.index}
                    </span>
                    <h3 className="text-base font-medium text-[var(--color-text-primary)]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:col-span-8">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <ParallaxFrame offsetPx={16}>
              <ImageOverlay
                src={INNOVATION_ASSETS.astronautLab}
                alt={INNOVATION_ASSETS.astronautLabAlt}
                aspectRatio="16/9"
                treatment="subtle-vignette"
                zoomOnHover
              />
            </ParallaxFrame>
            <p className="mt-3 text-xs text-[var(--color-text-muted)]">
              Conceptual visual representing scientific curiosity and practical engineering exploration.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
