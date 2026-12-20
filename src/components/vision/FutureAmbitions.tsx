import { MotionFallback } from './MotionFallback';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import { FUTURE_AMBITIONS } from '@/src/constants/vision';

export function FutureAmbitions() {
  return (
    <section
      aria-labelledby="future-ambitions-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[#070B14] py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
              Future Ambitions
            </p>
            <h2
              id="future-ambitions-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-balance text-[var(--color-text-primary)] sm:text-4xl lg:text-[2.75rem]"
            >
              Building capabilities for a world that continues to evolve.
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[var(--color-text-muted)]">
            Strategic ambitions and long-term directions—not completed achievements or guaranteed
            claims.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FUTURE_AMBITIONS.map((ambition, index) => (
            <Reveal key={ambition.index} delay={index * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#050912] transition-colors hover:border-[var(--color-accent-cyan-border)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border-subtle)] bg-[#070B12]">
                  <MotionFallback
                    src={ambition.image}
                    alt={ambition.imageAlt}
                    fallbackTitle={ambition.title}
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050912]/70 via-transparent to-transparent"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--color-accent-cyan)] tabular-nums uppercase">
                    {ambition.index} · Strategic Area
                  </p>
                  <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[var(--color-text-primary)]">
                    {ambition.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {ambition.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
