import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { INNOVATION_ASSETS } from '@/src/constants/innovation';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

const INSPIRATION_TOPICS = [
  'Flight science',
  'Mechanical engineering',
  'Intelligent systems',
  'Robotics',
  'Electronic control systems',
  'Future scientific exploration',
] as const;

/**
 * Section 12 — Full-width Aerospace & Emerging Technology conceptual inspiration band.
 * Explicitly distinguishes aspirational curiosity from actual company operations.
 */
export function AerospaceExploration() {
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
    prefersReduced ? ['0%', '0%'] : ['-7%', '7%']
  );

  return (
    <section
      id="domain-aerospace"
      ref={sectionRef}
      aria-label="Aerospace and Emerging Technology Inspiration"
      className="relative flex min-h-[min(72svh,660px)] scroll-mt-[var(--header-height)] items-center overflow-hidden border-b border-[var(--color-border-subtle)] bg-[#070B12] py-24 md:py-32"
    >
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-12 inset-x-0 will-change-transform"
      >
        <img
          src={INNOVATION_ASSETS.aerospaceHorizon}
          alt={INNOVATION_ASSETS.aerospaceHorizonAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-[70%_55%]"
        />
      </motion.div>

      {/* Directional contrast scrim keeping twilight aircraft silhouette legible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(7,11,18,0.94) 0%, rgba(7,11,18,0.8) 44%, rgba(7,11,18,0.28) 76%, rgba(7,11,18,0.2) 100%)',
        }}
      />

      <Container className="relative z-10">
        <Reveal className="max-w-[600px]">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-amber)]">
            EMERGING TECHNOLOGIES
          </p>
          <h2
            className="mt-4 font-medium tracking-[-0.025em] text-[var(--color-text-primary)]"
            style={{
              fontSize: 'clamp(2.1rem, 1.45rem + 2vw, 3.5rem)',
              lineHeight: 1.09,
              textWrap: 'balance',
            }}
          >
            Curiosity has no final frontier.
          </h2>
          <p className="mt-5 max-w-[54ch] type-body text-[var(--color-text-secondary)]">
            Aerospace and frontier engineering spark deep questions about how physical laws, resilient electronics, and intelligent software work together under demanding conditions.
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[var(--color-text-secondary)]">
            {INSPIRATION_TOPICS.map((topic) => (
              <li key={topic} className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[var(--color-accent-amber)]" aria-hidden="true" />
                <span>{topic}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate('/vision')}
              className="bg-[#070B12]/45 backdrop-blur-[4px] border-white/24 hover:border-[#F4CF93]/50"
            >
              Discover Our Future Vision
            </Button>
          </div>

          <p className="mt-6 max-w-[54ch] text-xs leading-relaxed text-[var(--color-text-muted)]">
            Conceptual inspiration only. Swarnim Inotecs does not manufacture aircraft, operate rockets, or conduct space missions.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
