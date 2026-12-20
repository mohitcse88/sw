import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { CAREERS_ASSETS } from '@/src/constants/careers';
import { useAppRouter } from '@/src/context/RouterContext';

export function CareerInterestCTA() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-labelledby="career-interest-heading"
      className="relative isolate overflow-hidden border-t border-[var(--color-border-subtle)] bg-[#04070D] py-24 sm:py-32"
    >
      <img
        src={CAREERS_ASSETS.closingWorkspace}
        alt="Modern architectural atrium representing long-term career ambition and collaboration."
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#04070D] via-[#04070D]/75 to-[#04070D]/85"
      />

      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
            Stay Connected
          </p>
          <h2
            id="career-interest-heading"
            className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-balance text-white sm:text-5xl"
          >
            Your curiosity could shape what comes next.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--color-text-secondary)]">
            We welcome relevant professional interests and meaningful collaboration aligned with
            technology, education, innovation, and enterprise.
          </p>
          <div className="mt-9 flex justify-center">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              onClick={() => navigate('/contact?inquiry=careers')}
            >
              Express Career Interest
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
