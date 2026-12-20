import { MaskReveal } from '@/src/components/motion/MotionPresets';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import { PROJECTS_ASSETS } from '@/src/constants/projects';

const CREATION_PRINCIPLES = [
  {
    title: 'Software Meets Hardware',
    description:
      'Connecting interface design, code logic, and data thinking with sensors, enclosures, and physical mechanisms.',
  },
  {
    title: 'Honest Concept Framing',
    description:
      'Distinguishing clearly between early learning studies, evolving prototypes, and reviewed product concepts.',
  },
  {
    title: 'Iterative Problem Solving',
    description:
      'Focusing on observation, structured experimentation, and thoughtful improvement over quick shortcuts.',
  },
] as const;

export function PracticalCreationIntro() {
  return (
    <section
      aria-labelledby="practical-creation-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 sm:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.2em] text-[var(--color-accent-cyan)] uppercase">
              Practical Engineering Mindset
            </p>
            <h2
              id="practical-creation-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-4xl lg:text-[2.75rem]"
            >
              Learning becomes meaningful when ideas take shape.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--color-text-secondary)]">
              Theory builds clarity, but creating something tangible reveals how real systems
              behave. Every example in this showcase illustrates how curiosity progresses from an
              initial question to structured design, testing, and clear presentation.
            </p>

            <div className="mt-9 grid grid-cols-1 gap-6 border-t border-[var(--color-border-subtle)] pt-8 sm:grid-cols-3">
              {CREATION_PRINCIPLES.map((item) => (
                <div key={item.title}>
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <MaskReveal delay={0.08} className="lg:col-span-6">
            <figure className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={PROJECTS_ASSETS.workspaceCreation}
                  alt="Authentic engineering workbench displaying graph-paper sketches, calipers, a compact electronics prototype, a robotic wheel assembly, and a laptop."
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="border-t border-[var(--color-border-subtle)] px-5 py-3.5 text-xs text-[var(--color-text-muted)]">
                Conceptual workbench combining early planning sketches, digital tools, and hardware
                prototyping.
              </figcaption>
            </figure>
          </MaskReveal>
        </div>
      </Container>
    </section>
  );
}
