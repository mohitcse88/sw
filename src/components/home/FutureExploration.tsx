import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { HOME_ASSETS } from '@/src/constants/home';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Section 11 — Cinematic Future Exploration
 * Full-width aspirational Mars exploration visual with slow scroll-linked depth parallax
 * and subtle atmospheric haze drift. Clearly identified as aspirational imagery.
 */
export function FutureExploration() {
  const { navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ['0%', '0%'] : ['-5%', '5%']
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="future-exploration-heading"
      className="relative flex min-h-[540px] md:min-h-[640px] items-center overflow-hidden border-t border-[var(--color-border-hairline)] bg-[#070B12] py-24 md:py-32"
    >
      {/* Background Photographic Plane with Restrained Scroll Parallax */}
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-10 inset-x-0 will-change-transform"
      >
        <img
          src={HOME_ASSETS.marsHorizon}
          alt="Astronaut and autonomous robotic rover overlooking a Martian canyon at twilight"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-[70%_45%]"
        />
      </motion.div>

      {/* Subtle Atmospheric Dust Warmth Shift */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.18, 0.34, 0.18] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 45% at 75% 65%, rgba(244, 207, 147, 0.28), transparent 70%)',
          }}
        />
      )}

      {/* Measured Readability Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(7,11,18,0.92) 0%, rgba(7,11,18,0.72) 42%, rgba(7,11,18,0.22) 78%, rgba(7,11,18,0.16) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0B1421] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070B12] to-transparent"
      />

      <Container className="relative z-10">
        <Reveal className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-accent-amber)]">
            Future Inspiration
          </p>
          <h2
            id="future-exploration-heading"
            className="mt-4 type-section font-semibold text-[var(--color-text-primary)]"
          >
            The next frontier is yours to build.
          </h2>
          <p className="mt-5 max-w-[50ch] type-body text-[var(--color-text-secondary)]">
            Every breakthrough begins with curiosity. Through learning, experimentation, and engineering, the next generation can explore possibilities beyond today&apos;s boundaries.
          </p>
          <div className="mt-8">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate('/vision')}
              className="bg-[var(--color-accent-amber)] text-[#070B12] hover:bg-[#F7DCAD]"
            >
              Discover Our Future
            </Button>
          </div>
          <p className="mt-6 text-[11.5px] text-[var(--color-text-muted)]">
            Aspirational exploration imagery illustrating long-term scientific inspiration, not an existing aerospace program.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
