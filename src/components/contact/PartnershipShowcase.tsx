import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import {
  CONTACT_ASSETS,
  PARTNERSHIP_TYPES,
  type InquiryCategoryId,
} from '@/src/constants/contact';

interface PartnershipShowcaseProps {
  onSelectPartnership: (category: InquiryCategoryId) => void;
}

export function PartnershipShowcase({ onSelectPartnership }: PartnershipShowcaseProps) {
  const handleDiscuss = () => {
    onSelectPartnership('partnership');
    document.getElementById('inquiry-form-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      id="partnerships-section"
      aria-labelledby="partnerships-heading"
      className="scroll-mt-20 border-t border-[var(--color-border-subtle)] bg-[#050912] py-20 sm:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-gold)] uppercase">
              Partner With Us
            </p>
            <h2
              id="partnerships-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-balance text-[var(--color-text-primary)] sm:text-4xl lg:text-5xl"
            >
              Great possibilities begin with collaboration.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--color-text-secondary)]">
              Swarnim Inotecs seeks to explore thoughtful collaboration across education,
              engineering, technology development, employment, and enterprise. All areas below
              represent potential pathways rather than signed existing partnerships.
            </p>
            <div className="mt-8">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                onClick={handleDiscuss}
              >
                Discuss a Partnership
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <figure className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#070B12]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={CONTACT_ASSETS.partnershipAlliance}
                  alt="Conceptual discussion between an institutional educator and an engineering lead reviewing a hardware prototype."
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-[var(--color-border-subtle)] px-5 py-3 text-xs text-[var(--color-text-muted)]">
                Potential collaboration across academic institutions, technology teams, employers,
                and independent innovators.
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[var(--color-border-subtle)] pt-12 md:grid-cols-2 lg:grid-cols-3">
          {PARTNERSHIP_TYPES.map((type, index) => (
            <Reveal key={type.index} delay={index * 0.05}>
              <article className="flex h-full flex-col rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#080E1A] p-6">
                <span className="font-mono text-[11px] font-medium tabular-nums text-[var(--color-accent-gold)]">
                  {type.index} · Potential Pathway
                </span>
                <h3 className="mt-2.5 font-display text-lg font-semibold text-[var(--color-text-primary)]">
                  {type.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {type.summary}
                </p>
                <ul className="mt-5 space-y-1.5 border-t border-[var(--color-border-subtle)] pt-4 text-xs text-[var(--color-text-muted)]">
                  {type.areas.map((area) => (
                    <li key={area} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent-gold)]"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
