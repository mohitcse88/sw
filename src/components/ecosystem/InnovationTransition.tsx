import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { ECOSYSTEM_ASSETS } from '@/src/constants/ecosystem';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Section 10 — Cinematic Innovation Transition
 * Full-width parallax scene transitioning the visitor from the ecosystem into /innovation.
 */
export function InnovationTransition() {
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
      aria-label="Learn, Build, Innovate, Create Opportunity"
      className="relative flex min-h-[500px] md:min-h-[580px] items-center overflow-hidden border-t border-[var(--color-border-subtle)] bg-[#070B12] py-20 md:py-28"
    >
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-10 inset-x-0 will-change-transform"
      >
        <img
          src={ECOSYSTEM_ASSETS.innovationTransition}
          alt="Engineers collaborating along brushed-steel workbenches testing a robotic prototype and electronic enclosures inside a futuristic product development studio"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-[68%_40%]"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(7,11,18,0.94) 0%, rgba(7,11,18,0.78) 44%, rgba(7,11,18,0.28) 78%, rgba(7,11,18,0.18) 100%)',
        }}
      />

      <Container className="relative z-10">
        <Reveal className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-accent-cyan)]">
            From Idea to Invention
          </p>
          <h2 className="mt-4 type-section font-semibold text-[var(--color-text-primary)]">
            Learn. Build. Innovate. Create Opportunity.
          </h2>
          <p className="mt-5 max-w-[50ch] type-body text-[var(--color-text-secondary)]">
            Through connected approaches to learning, engineering, careers, and entrepreneurship, Swarnim Inotecs aims to empower people to build meaningful technological solutions.
          </p>
          <div className="mt-8">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate('/innovation')}
            >
              Experience Innovation
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
