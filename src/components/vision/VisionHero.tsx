import { motion } from 'framer-motion';
import { ArrowDownRight, Compass } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { MotionFallback } from './MotionFallback';
import { ParallaxFrame } from '@/src/components/motion/ParallaxFrame';
import { MOTION_DURATION, MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Button, Container } from '@/src/components/ui';
import { VISION_ASSETS } from '@/src/constants/vision';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

export function VisionHero() {
  const { navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldAnimate = !prefersReduced && isInView;

  const handleScrollToVision = () => {
    document.getElementById('vision-statement')?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="vision-hero-title"
      className="relative isolate flex min-h-[92vh] w-full items-end overflow-hidden bg-[#05080F] pt-28 pb-16 sm:pt-36 sm:pb-24 lg:items-center lg:py-28"
    >
      {/* Photorealistic aerospace & robotics hall background with slow drift */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <ParallaxFrame className="h-[112%] w-full -mt-[6%]" offsetPx={24}>
          <motion.div
            initial={prefersReduced ? { scale: 1 } : { scale: 1.06 }}
            animate={
              shouldAnimate
                ? { scale: [1.03, 1.07, 1.03], x: [0, -8, 0] }
                : { scale: 1.03, x: 0 }
            }
            transition={
              shouldAnimate
                ? { duration: 28, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0 }
            }
            className="h-full w-full will-change-transform"
          >
            <MotionFallback
              src={VISION_ASSETS.heroAstronautFacility}
              alt="Realistic young astronaut standing calmly inside a vast dark aerospace and robotics engineering facility alongside a humanoid robotic chassis and spacecraft structure."
              objectPosition="66% 42%"
              loading="eager"
              fallbackTitle="Aspirational Aerospace & Robotics Concept"
            />
          </motion.div>
        </ParallaxFrame>

        {/* Subtle slow environmental light sweep */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            animate={
              shouldAnimate
                ? { opacity: [0.16, 0.28, 0.16], x: ['-4%', '4%', '-4%'] }
                : { opacity: 0.18, x: '0%' }
            }
            transition={
              shouldAnimate
                ? { duration: 16, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0 }
            }
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_22%,rgba(56,189,248,0.16),transparent_52%)]"
          />
        )}

        {/* Measured WCAG contrast scrims keeping left typography crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04070D]/95 via-[#050912]/78 to-[#050912]/20"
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
            Our Mission &amp; Vision
          </motion.p>

          <motion.h1
            id="vision-hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: 0.08,
              ease: MOTION_EASING.smooth,
            }}
            className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-balance text-[var(--color-text-primary)] sm:text-5xl lg:text-[4.25rem]"
          >
            The future is ours to build.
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
            We envision a future where curiosity becomes knowledge, knowledge becomes creation, and
            technology becomes a powerful foundation for meaningful human development.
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
              onClick={handleScrollToVision}
            >
              Discover Our Vision
            </Button>
            <Button
              variant="secondary"
              size="lg"
              leftIcon={<Compass className="h-4 w-4" aria-hidden="true" />}
              onClick={() => navigate('/innovation')}
            >
              Explore Our Innovation
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: MOTION_DURATION.reveal, delay: 0.36 }}
            className="mt-9 max-w-lg text-xs leading-relaxed text-[var(--color-text-muted)]"
          >
            Aspirational imagery representing long-term curiosity and human potential—not current
            aerospace operations or facilities.
          </motion.p>
        </div>
      </Container>
    </section>
  );
}
