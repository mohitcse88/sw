import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { CONTACT_ASSETS } from '@/src/constants/contact';
import { useAppRouter } from '@/src/context/RouterContext';

export function ContactCTA() {
  const { navigate } = useAppRouter();

  const handleScrollToForm = () => {
    document.getElementById('inquiry-form-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="relative isolate overflow-hidden border-t border-[var(--color-border-subtle)] bg-[#04070D] py-24 sm:py-32"
    >
      <img
        src={CONTACT_ASSETS.closingHorizon}
        alt="Conceptual interconnected network backdrop symbolizing collaboration across the Swarnim Inotecs ecosystem."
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
            Shared Possibilities
          </p>
          <h2
            id="contact-cta-heading"
            className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-balance text-white sm:text-5xl"
          >
            The future is better when we build it together.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--color-text-secondary)]">
            Explore meaningful possibilities across education, technology, innovation, employment,
            and enterprise with Swarnim Inotecs.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              onClick={handleScrollToForm}
            >
              Start a Conversation
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/ecosystem')}
            >
              Discover Our Ecosystem
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
