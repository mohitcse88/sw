import { MissionPillars } from './MissionPillars';
import { MotionFallback } from './MotionFallback';
import { MaskReveal } from '@/src/components/motion/MotionPresets';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import { MISSION_CONTENT, VISION_ASSETS } from '@/src/constants/vision';

export function MissionStatement() {
  return (
    <section
      id="mission"
      aria-labelledby="mission-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[#070B14] py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
              {MISSION_CONTENT.eyebrow}
            </p>
            <h2
              id="mission-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-balance text-[var(--color-text-primary)] sm:text-4xl lg:text-5xl"
            >
              {MISSION_CONTENT.heading}
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-[1.65] text-[var(--color-text-secondary)] sm:text-xl">
              {MISSION_CONTENT.statement}
            </p>
          </Reveal>

          <MaskReveal delay={0.08} className="lg:col-span-5">
            <figure className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)]">
              <div className="aspect-[4/3] w-full">
                <MotionFallback
                  src={VISION_ASSETS.innovationLab}
                  alt="Dark engineering studio environment representing practical technology learning and collaboration."
                  fallbackTitle="Engineering & Learning Studio"
                />
              </div>
              <figcaption className="border-t border-[var(--color-border-subtle)] px-5 py-3 text-xs text-[var(--color-text-muted)]">
                Education, engineering, employment, and enterprise connected by practical purpose.
              </figcaption>
            </figure>
          </MaskReveal>
        </div>

        <MissionPillars />
      </Container>
    </section>
  );
}
