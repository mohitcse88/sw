import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { INNOVATION_ASSETS } from '@/src/constants/innovation';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Section 16 — Final cinematic CTA band closing the Innovation & Technology journey.
 */
export function InnovationCTA() {
  const { navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();
  const ctaRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ['0%', '0%'] : ['-6%', '6%']
  );

  return (
    <section
      ref={ctaRef}
      aria-label="Explore Education and Vision"
      className="relative flex min-h-[min(64svh,580px)] items-center overflow-hidden bg-[#070B12] py-24 md:py-32"
    >
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-10 inset-x-0 will-change-transform"
      >
        <img
          src={INNOVATION_ASSETS.studioClosing}
          alt={INNOVATION_ASSETS.studioClosingAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(7,11,18,0.86) 0%, rgba(11,20,33,0.74) 50%, rgba(7,11,18,0.94) 100%)',
        }}
      />

      <Container narrow className="relative z-10">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-cyan)]">
            SWARNIM INOTECS
          </p>
          <h2
            className="mt-4 font-medium tracking-[-0.025em] text-[var(--color-text-primary)]"
            style={{
              fontSize: 'clamp(2.2rem, 1.45rem + 2.1vw, 3.6rem)',
              lineHeight: 1.09,
              textWrap: 'balance',
            }}
          >
            Imagine. Engineer. Innovate.
          </h2>
          <p className="mx-auto mt-5 max-w-[58ch] type-body text-[var(--color-text-secondary)]">
            The future belongs to people who ask better questions, explore new possibilities, and transform knowledge into meaningful creations.
          </p>

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate('/academy')}
              className="justify-center"
            >
              Explore Technology Education
            </Button>

            <Button
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate('/vision')}
              className="justify-center bg-[#070B12]/45 backdrop-blur-[4px] border-white/24 hover:bg-[var(--color-surface-hover)]/80"
            >
              Discover Our Vision
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
