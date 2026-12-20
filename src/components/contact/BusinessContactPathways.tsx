import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import {
  BUSINESS_CONTACT_PATHWAYS,
  type InquiryCategoryId,
} from '@/src/constants/contact';
import { useAppRouter } from '@/src/context/RouterContext';

interface BusinessContactPathwaysProps {
  onSelectCategory: (category: InquiryCategoryId) => void;
}

const ACCENT_MAP = {
  cyan: 'text-[var(--color-accent-cyan)] border-[var(--color-accent-cyan-border)]',
  gold: 'text-[var(--color-accent-gold)] border-[var(--color-accent-gold)]/35',
  amber: 'text-[#F0A060] border-[#F0A060]/35',
} as const;

export function BusinessContactPathways({ onSelectCategory }: BusinessContactPathwaysProps) {
  const { navigate } = useAppRouter();

  const handleAction = (pathway: (typeof BUSINESS_CONTACT_PATHWAYS)[number]) => {
    if (pathway.actionType === 'route' && pathway.routeTarget) {
      navigate(pathway.routeTarget);
      return;
    }
    if (pathway.categoryTarget) {
      onSelectCategory(pathway.categoryTarget);
      document.getElementById('inquiry-form-section')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      aria-labelledby="business-pathways-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[#070B14] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
            Business Pathways
          </p>
          <h2
            id="business-pathways-heading"
            className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-balance text-[var(--color-text-primary)] sm:text-4xl"
          >
            Connect with the right business.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {BUSINESS_CONTACT_PATHWAYS.map((pathway, index) => (
            <Reveal key={pathway.id} delay={index * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#050912]">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border-subtle)] bg-[#070B12]">
                  <img
                    src={pathway.image}
                    alt={pathway.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050912]/75 via-transparent to-transparent"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className={`text-[11px] font-medium tracking-[0.16em] uppercase ${ACCENT_MAP[pathway.accent].split(' ')[0]}`}>
                    {pathway.eyebrow}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--color-text-primary)]">
                    {pathway.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {pathway.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleAction(pathway)}
                    className={`mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 self-start whitespace-nowrap rounded-[var(--radius-sm)] border bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-[var(--color-surface-hover)] cursor-pointer ${ACCENT_MAP[pathway.accent]}`}
                  >
                    {pathway.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
