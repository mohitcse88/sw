import { ArrowRight } from 'lucide-react';
import { Fragment } from 'react';
import { MotionFallback } from './MotionFallback';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import { COLLABORATION_FLOW, VISION_ASSETS } from '@/src/constants/vision';

export function HumanMachineCollaboration() {
  return (
    <section
      id="human-machine"
      aria-labelledby="human-machine-heading"
      className="scroll-mt-20 border-t border-[var(--color-border-subtle)] bg-[#050912] py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
              Human &amp; Machine Collaboration
            </p>
            <h2
              id="human-machine-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-balance text-[var(--color-text-primary)] sm:text-4xl lg:text-5xl"
            >
              Human curiosity. Machine intelligence.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--color-text-secondary)]">
              Software, artificial intelligence, electronics, robotics, and mechanical engineering
              reach their highest value when guided by human judgment, creativity, and ethics.
              Machines execute with precision; people decide what is worth building.
            </p>

            {/* 4-step conceptual connection progression */}
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {COLLABORATION_FLOW.map((step, index) => (
                <div
                  key={step.index}
                  className="rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[#080E1A] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium tabular-nums text-[var(--color-accent-cyan)]">
                      {step.index}
                    </span>
                    {index < COLLABORATION_FLOW.length - 1 && (
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[var(--color-text-muted)]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-sm font-semibold text-[var(--color-text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-muted)]">
              {COLLABORATION_FLOW.map((step, idx) => (
                <Fragment key={step.title}>
                  {idx > 0 && <span aria-hidden="true">→</span>}
                  <span>{step.title}</span>
                </Fragment>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <figure className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#070B12]">
              <div className="aspect-[4/3] w-full">
                <MotionFallback
                  src={VISION_ASSETS.humanoidRobotics}
                  alt="Conceptual matte-titanium humanoid robotics study inside a dark engineering studio."
                  fallbackTitle="Conceptual Humanoid Robotics Study"
                />
              </div>
              <figcaption className="border-t border-[var(--color-border-subtle)] px-5 py-3.5 text-xs text-[var(--color-text-muted)]">
                Conceptual robotics visualization illustrating human-centered engineering—not a
                manufactured Swarnim Inotecs robot.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
