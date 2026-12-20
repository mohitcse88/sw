import { motion } from 'framer-motion';
import { ArrowDownRight, Compass } from 'lucide-react';
import { ParallaxFrame } from '@/src/components/motion/ParallaxFrame';
import { MOTION_DURATION, MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Button, Container } from '@/src/components/ui';
import { PROJECTS_ASSETS } from '@/src/constants/projects';
import { useAppRouter } from '@/src/context/RouterContext';

export function ProjectsHero() {
  const { navigate } = useAppRouter();

  const handleScrollToGallery = () => {
    const el = document.getElementById('project-gallery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-labelledby="projects-hero-title"
      className="relative isolate flex min-h-[88vh] w-full items-end overflow-hidden bg-[var(--color-bg-deep-space)] pt-28 pb-16 sm:pt-36 sm:pb-24 lg:min-h-[90vh] lg:items-center lg:py-28"
    >
      {/* Background cinematic studio visual with subtle vertical parallax */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <ParallaxFrame className="h-[112%] w-full -mt-[6%]" offsetPx={22}>
          <img
            src={PROJECTS_ASSETS.heroStudio}
            alt="Conceptual dark engineering creation studio featuring a rover prototype, PCB assembly, educational drone, and robotic arm."
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[72%_45%]"
          />
        </ParallaxFrame>
        {/* Layered contrast scrims preserving clean negative space on the left */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04070D]/95 via-[#060B14]/82 to-[#060B14]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-deep-space)] via-transparent to-[#04070D]/60"
        />
      </div>

      <Container className="relative z-10">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATION.component, ease: MOTION_EASING.smooth }}
            className="text-xs font-medium tracking-[0.2em] text-[var(--color-accent-cyan)] uppercase"
          >
            Projects &amp; Student Creations
          </motion.p>

          <motion.h1
            id="projects-hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: 0.06,
              ease: MOTION_EASING.smooth,
            }}
            className="mt-5 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--color-text-primary)] sm:text-5xl lg:text-[4rem]"
          >
            Built with curiosity.
            <br />
            <span className="text-[var(--color-text-secondary)]">Driven by innovation.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: 0.14,
              ease: MOTION_EASING.smooth,
            }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg"
          >
            Explore illustrative engineering concepts, learning prototypes, and software–hardware
            experiments showing how foundational ideas take tangible form across software, AI,
            robotics, electronics, IoT, and drones.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: 0.22,
              ease: MOTION_EASING.smooth,
            }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowDownRight className="h-4 w-4" aria-hidden="true" />}
              onClick={handleScrollToGallery}
            >
              Explore Projects
            </Button>
            <Button
              variant="secondary"
              size="lg"
              leftIcon={<Compass className="h-4 w-4" aria-hidden="true" />}
              onClick={() => navigate('/innovation')}
            >
              Discover Our Technology
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: MOTION_DURATION.reveal, delay: 0.34 }}
            className="mt-8 text-xs tracking-wide text-[var(--color-text-muted)]"
          >
            Conceptual studio visualization · All showcase entries below are clearly labeled
            illustrative concepts.
          </motion.p>
        </div>
      </Container>
    </section>
  );
}
