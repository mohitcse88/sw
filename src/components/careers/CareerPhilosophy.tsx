import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import { CAREER_PHILOSOPHY_THEMES } from '@/src/constants/careers';

export function CareerPhilosophy() {
  return (
    <section
      aria-labelledby="career-philosophy-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[#070B14] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
              Working Philosophy
            </p>
            <h2
              id="career-philosophy-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-balance text-[var(--color-text-primary)] sm:text-4xl"
            >
              Work on ideas that can make a difference.
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[var(--color-text-muted)]">
            Intended working values guiding future team growth—no unverified benefits or salary
            claims are published here.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[var(--color-border-subtle)] pt-10 sm:grid-cols-2 lg:grid-cols-5">
          {CAREER_PHILOSOPHY_THEMES.map((theme, index) => (
            <Reveal key={theme.index} delay={index * 0.05} className="flex flex-col">
              <span className="font-mono text-xs font-medium tabular-nums text-[var(--color-accent-cyan)]">
                {theme.index}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-[var(--color-text-primary)]">
                {theme.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {theme.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
