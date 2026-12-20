import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { GOINJOB_EXTERNAL_URL, getGoinjobPlatformLink } from '@/src/constants/goinjob';
import { useAppRouter } from '@/src/context/RouterContext';

export function GoinjobConnection() {
  const { navigate } = useAppRouter();
  const platformLink = getGoinjobPlatformLink('employment' as 'employers');

  return (
    <section
      aria-labelledby="goinjob-connection-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[#070B14] py-20 sm:py-24"
    >
      <Container>
        <Reveal>
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[#080E1A] p-8 sm:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-gold)] uppercase">
                  Career Pathways Distinction
                </p>
                <h2
                  id="goinjob-connection-heading"
                  className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-balance text-[var(--color-text-primary)] sm:text-3xl"
                >
                  Looking for broader employment opportunities?
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[var(--color-border-subtle)] pt-6 sm:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                      Swarnim Inotecs Careers
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      Represents potential employment opportunities directly within Swarnim Inotecs
                      itself.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--color-accent-gold)]">
                      Goinjob Platform
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      Represents the wider employment and recruitment vertical connecting job
                      seekers and employers across the ecosystem.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  onClick={() => navigate('/goinjob')}
                >
                  Explore Goinjob
                </Button>
                {GOINJOB_EXTERNAL_URL ? (
                  <a
                    href={GOINJOB_EXTERNAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] px-5 py-3 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-hover)]"
                  >
                    Visit Goinjob Platform
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => navigate(platformLink.href)}
                  >
                    Employment Inquiry
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
