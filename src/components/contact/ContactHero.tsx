import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { ParallaxFrame } from '@/src/components/motion/ParallaxFrame';
import { MOTION_DURATION, MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Button, Container } from '@/src/components/ui';
import { CONTACT_ASSETS } from '@/src/constants/contact';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

export function ContactHero() {
  const prefersReduced = useReducedMotionPref();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      aria-labelledby="contact-hero-title"
      className="relative isolate flex min-h-[82vh] w-full items-end overflow-hidden bg-[#05080F] pt-28 pb-16 sm:pt-36 sm:pb-24 lg:items-center lg:py-24"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <ParallaxFrame className="h-[112%] w-full -mt-[6%]" offsetPx={18}>
          <img
            src={CONTACT_ASSETS.heroConnect}
            alt="Conceptual evening strategy lounge where Indian technology leaders and partners engage in focused discussion."
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[72%_46%]"
          />
        </ParallaxFrame>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04070D]/95 via-[#060B14]/84 to-[#060B14]/25"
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
            Connect With Swarnim Inotecs
          </motion.p>

          <motion.h1
            id="contact-hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: 0.08,
              ease: MOTION_EASING.smooth,
            }}
            className="mt-5 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-balance text-[var(--color-text-primary)] sm:text-5xl lg:text-[4rem]"
          >
            Let&apos;s build what comes next.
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
            Whether you are a student, parent, school, professional, innovator, technology company,
            or potential business partner, discover how we can explore meaningful opportunities
            together.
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
              onClick={() => scrollTo('inquiry-form-section')}
            >
              Start a Conversation
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => scrollTo('partnerships-section')}
            >
              Explore Partnerships
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
