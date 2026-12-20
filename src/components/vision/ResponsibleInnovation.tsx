import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import { RESPONSIBLE_PRINCIPLES } from '@/src/constants/vision';

export function ResponsibleInnovation() {
  return (
    <section
      aria-labelledby="responsible-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[#070B14] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
              Guiding Principles
            </p>
            <h2
              id="responsible-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-balance text-[var(--color-text-primary)] sm:text-4xl"
            >
              Build the future responsibly.
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[var(--color-text-muted)]">
            Foundational values guiding our educational and engineering outlook—not formal
            third-party certifications.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[var(--color-border-subtle)] pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {RESPONSIBLE_PRINCIPLES.map((principle, index) => (
            <Reveal key={principle.index} delay={index * 0.03} className="flex flex-col">
              <span className="font-mono text-[11px] font-medium tabular-nums text-[var(--color-accent-cyan)]">
                {principle.index}
              </span>
              <h3 className="mt-2 font-display text-base font-semibold text-[var(--color-text-primary)]">
                {principle.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {principle.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
