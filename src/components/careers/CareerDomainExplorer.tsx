import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import { CAREER_DOMAINS } from '@/src/constants/careers';
import { useAppRouter } from '@/src/context/RouterContext';

export function CareerDomainExplorer() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-labelledby="career-domains-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[#070B14] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
              Potential Areas of Contribution
            </p>
            <h2
              id="career-domains-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-balance text-[var(--color-text-primary)] sm:text-4xl"
            >
              Discover where your capabilities could contribute.
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[var(--color-text-muted)]">
            Illustrative professional disciplines—not confirmed open vacancies.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAREER_DOMAINS.map((domain, index) => (
            <Reveal key={domain.id} delay={index * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#050912] transition-colors hover:border-[var(--color-accent-cyan-border)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border-subtle)] bg-[#070B12]">
                  <img
                    src={domain.image}
                    alt={domain.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050912]/70 via-transparent to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-medium tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
                    Potential Domain
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[var(--color-text-primary)]">
                    {domain.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {domain.description}
                  </p>

                  <p className="mt-4 border-t border-[var(--color-border-subtle)] pt-4 font-mono text-[11px] text-[var(--color-text-muted)]">
                    {domain.capabilities.join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        `/contact?inquiry=careers&domain=${encodeURIComponent(domain.inquiryParam)}`
                      )
                    }
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-accent-cyan)] cursor-pointer self-start"
                  >
                    <span>Express Interest</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
