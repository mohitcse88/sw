import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { ParallaxFrame } from '@/src/components/motion/ParallaxFrame';
import { MOTION_DURATION, MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Button, Container } from '@/src/components/ui';
import { CAREERS_ASSETS } from '@/src/constants/careers';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

export function CareersHero() {
  const prefersReduced = useReducedMotionPref();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      aria-labelledby="careers-hero-title"
      className="relative isolate flex min-h-[88vh] w-full items-end overflow-hidden bg-[#05080F] pt-28 pb-16 sm:pt-36 sm:pb-24 lg:items-center lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <ParallaxFrame className="h-[112%] w-full -mt-[6%]" offsetPx={20}>
          <img
            src={CAREERS_ASSETS.heroEngineers}
            alt="Conceptual engineering workspace showing Indian technology professionals collaborating around software systems, a circuit prototype, and a robotic arm."
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[70%_42%]"
          />
        </ParallaxFrame>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04070D]/95 via-[#060B14]/82 to-[#060B14]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#05080F] via-transparent to-[#04070D]/60"
        />
      </div>

      <Container className="relative z-10">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATION.component, ease: MOTION_EASING.smooth }}
            className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase"
          >
            Careers at Swarnim Inotecs
          </motion.p>

          <motion.h1
            id="careers-hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: 0.08,
              ease: MOTION_EASING.smooth,
            }}
            className="mt-5 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-balance text-[var(--color-text-primary)] sm:text-5xl lg:text-[4rem]"
          >
            Build the future with us.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: 0.16,
              ease: MOTION_EASING.smooth,
            }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg"
          >
            Join a vision driven by curiosity, practical engineering, meaningful innovation, and the
            ambition to create opportunities through technology.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: 0.24,
              ease: MOTION_EASING.smooth,
            }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowDownRight className="h-4 w-4" aria-hidden="true" />}
              onClick={() => scrollToSection('career-opportunities')}
            >
              Explore Career Opportunities
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => scrollToSection('career-culture')}
            >
              Discover Our Culture
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: MOTION_DURATION.reveal, delay: 0.34 }}
            className="mt-8 text-xs text-[var(--color-text-muted)]"
          >
            Conceptual workplace imagery representing technology collaboration—not actual employees
            or operating facilities.
          </motion.p>
        </div>
      </Container>
    </section>
  );
}
