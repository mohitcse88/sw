import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { PROJECTS_ASSETS, PROTOTYPE_TO_PRODUCT_STEPS } from '@/src/constants/projects';
import { useAppRouter } from '@/src/context/RouterContext';

export function PrototypeToProductSection() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-labelledby="prototype-to-product-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 sm:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.2em] text-[var(--color-accent-cyan)] uppercase">
              Ecosystem Pathway
            </p>
            <h2
              id="prototype-to-product-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-4xl"
            >
              Some ideas have the potential to become more.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--color-text-secondary)]">
              Not every learning experiment becomes a commercial product—and that is part of
              meaningful engineering. When an original concept shows lasting utility and quality,
              structured refinement opens a potential pathway toward EasyToShop.
            </p>

            <div className="mt-8 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={PROJECTS_ASSETS.prototypeVsProduct}
                  alt="Conceptual studio comparison illustrating early prototype hardware alongside a refined enclosure."
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-7">
              <Button
                variant="secondary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                onClick={() => navigate('/easytoshop')}
              >
                Explore EasyToShop
              </Button>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
              {PROTOTYPE_TO_PRODUCT_STEPS.map((item, index) => (
                <Reveal key={item.step} delay={index * 0.05}>
                  <li className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[var(--color-accent-cyan)] sm:col-span-2">
                      STEP {item.step}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-lg font-semibold text-[var(--color-text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
