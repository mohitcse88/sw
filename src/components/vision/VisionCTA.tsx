import { ArrowRight } from 'lucide-react';
import { MotionFallback } from './MotionFallback';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { VISION_ASSETS } from '@/src/constants/vision';
import { useAppRouter } from '@/src/context/RouterContext';

export function VisionCTA() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-labelledby="vision-cta-heading"
      className="relative isolate overflow-hidden border-t border-[var(--color-border-subtle)] bg-[#04070D] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <MotionFallback
          src={VISION_ASSETS.beyondBoundaries}
          alt="Cinematic horizon symbolizing human curiosity, technology, and future exploration."
          imgClassName="opacity-35"
          fallbackTitle="Future Exploration Horizon"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#04070D] via-[#04070D]/75 to-[#04070D]/85"
      />

      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
            Shared Future
          </p>
          <h2
            id="vision-cta-heading"
            className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-balance text-white sm:text-5xl"
          >
            Tomorrow begins with what we create today.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
            Swarnim Inotecs invites students, parents, schools, innovators, employers, technology
            companies, and partners to explore a shared vision of learning, engineering,
            innovation, and meaningful opportunity.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              onClick={() => navigate('/contact')}
            >
              Become Part of the Future
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/academy')}
            >
              Explore Technology Education
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
