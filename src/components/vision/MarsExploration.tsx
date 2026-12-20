import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { MotionFallback } from './MotionFallback';
import { ParallaxFrame } from '@/src/components/motion/ParallaxFrame';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import { VISION_ASSETS } from '@/src/constants/vision';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

export function MarsExploration() {
  const prefersReduced = useReducedMotionPref();
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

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

  const handleNext = () => {
    document.getElementById('ecosystem-future')?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      id="mars-exploration"
      ref={sectionRef}
      aria-labelledby="mars-heading"
      className="relative isolate flex min-h-[88vh] w-full items-end overflow-hidden border-t border-[#C46A34]/25 bg-[#120A07] py-24 sm:items-center sm:py-32"
    >
      {/* Photorealistic Martian terrain with subtle ambient camera drift and atmospheric dust haze */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <ParallaxFrame className="h-[112%] w-full -mt-[6%]" offsetPx={22}>
          <motion.div
            animate={
              shouldAnimate
                ? { scale: [1.02, 1.06, 1.02], x: [0, -6, 0] }
                : { scale: 1.02, x: 0 }
            }
            transition={
              shouldAnimate
                ? { duration: 32, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0 }
            }
            className="h-full w-full will-change-transform"
          >
            <MotionFallback
              src={VISION_ASSETS.marsFrontier}
              alt="Aspirational photorealistic Martian landscape featuring an astronaut standing alongside an industrial humanoid robotic companion and a six-wheeled rover under warm amber sunlight."
              objectPosition="68% 52%"
              fallbackTitle="Aspirational Mars Exploration Concept"
            />
          </motion.div>
        </ParallaxFrame>

        {/* Subtle drifting warm atmospheric dust veil (keeps astronaut and robot anatomy untouched) */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            animate={
              shouldAnimate
                ? { x: ['-6%', '6%', '-6%'], opacity: [0.12, 0.24, 0.12] }
                : { x: '0%', opacity: 0.16 }
            }
            transition={
              shouldAnimate
                ? { duration: 22, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0 }
            }
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_40%_65%,rgba(217,119,56,0.22),transparent_58%)]"
          />
        )}

        {/* Warm dark contrast scrims maintaining crisp left readability while highlighting Mars amber palette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#120906]/92 via-[#1A0D08]/68 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050912] via-transparent to-[#050912]/72"
        />
      </div>

      <Container className="relative z-10">
        <Reveal className="max-w-xl">
          <p className="text-xs font-medium tracking-[0.22em] text-[#F0A060] uppercase">
            Imagine the Next Frontier
          </p>
          <h2
            id="mars-heading"
            className="mt-4 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-balance text-white sm:text-5xl lg:text-[3.75rem]"
          >
            The next frontier is yours to build.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#F5E6DC]/85 sm:text-lg">
            It begins with a question. It grows through learning. It becomes real through
            experimentation, creativity, and engineering.
          </p>

          <div className="mt-9">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap shrink-0 rounded-[var(--radius-sm)] bg-[#E08A47] px-6 py-3 text-sm font-semibold text-[#160B06] transition-colors hover:bg-[#EE9C5C] active:scale-[0.985] cursor-pointer"
            >
              Continue to Our Ecosystem
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-8 max-w-md text-xs leading-relaxed text-[#F5E6DC]/60">
            Aspirational concept imagery with ambient atmospheric lighting—static photographic
            presentation rather than character animation or an active space program.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
