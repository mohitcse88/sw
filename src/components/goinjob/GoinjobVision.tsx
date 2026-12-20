import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import { GOINJOB_ASSETS, GOINJOB_VISION_CONTENT } from '@/src/constants/goinjob';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Section 11 — Grounded full-width corporate vision band with architectural dusk atrium photography.
 */
export function GoinjobVision() {
  const prefersReduced = useReducedMotionPref();
  const bandRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ['0%', '0%'] : ['-6%', '6%']
  );

  return (
    <section
      ref={bandRef}
      aria-label="Long-term Vision for Employment"
      className="relative flex min-h-[min(62svh,560px)] items-center overflow-hidden border-b border-[var(--color-border-subtle)] bg-[#070B12] py-24 md:py-32"
    >
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-10 inset-x-0 will-change-transform"
      >
        <img
          src={GOINJOB_ASSETS.visionFuture}
          alt={GOINJOB_ASSETS.visionFutureAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Measured contrast overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(7,11,18,0.88) 0%, rgba(11,20,33,0.72) 48%, rgba(7,11,18,0.92) 100%)',
        }}
      />

      <Container className="relative z-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#79B1DC]">
            {GOINJOB_VISION_CONTENT.kicker}
          </p>
          <h2
            className="mt-4 font-medium tracking-[-0.025em] text-[var(--color-text-primary)]"
            style={{
              fontSize: 'clamp(2rem, 1.4rem + 1.8vw, 3.25rem)',
              lineHeight: 1.12,
              textWrap: 'balance',
            }}
          >
            {GOINJOB_VISION_CONTENT.title}
          </h2>
          <p className="mx-auto mt-5 max-w-[60ch] type-body text-[var(--color-text-secondary)]">
            {GOINJOB_VISION_CONTENT.description}
          </p>
          <p className="mt-8 text-xs font-medium tracking-[0.06em] text-[var(--color-accent-cyan)]">
            {GOINJOB_VISION_CONTENT.closingLine}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
