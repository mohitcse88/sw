import { MaskReveal } from '@/src/components/motion/MotionPresets';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import { CAREERS_ASSETS, CULTURE_PRINCIPLES } from '@/src/constants/careers';

export function CareerCulture() {
  return (
    <section
      id="career-culture"
      aria-labelledby="career-culture-heading"
      className="scroll-mt-20 border-t border-[var(--color-border-subtle)] bg-[#050912] py-20 sm:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <MaskReveal className="lg:col-span-6">
            <figure className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#070B12]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={CAREERS_ASSETS.cultureCollab}
                  alt="Conceptual collaborative scene of Indian engineers discussing sketches, electronics, and software around a dark table."
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-[var(--color-border-subtle)] px-5 py-3.5 text-xs text-[var(--color-text-muted)]">
                Conceptual photography illustrating the collaborative environment Swarnim Inotecs
                aspires to foster.
              </figcaption>
            </figure>
          </MaskReveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
              Aspired Working Culture
            </p>
            <h2
              id="career-culture-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-balance text-[var(--color-text-primary)] sm:text-4xl"
            >
              Curiosity. Ownership. Collaboration.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
              As Swarnim Inotecs builds its long-term organization across education, engineering,
              employment, and innovation, these principles define the culture we aim to nurture.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-[var(--color-border-subtle)] pt-7 sm:grid-cols-2">
              {CULTURE_PRINCIPLES.map((principle) => (
                <div key={principle.title}>
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                    {principle.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    {principle.description}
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
