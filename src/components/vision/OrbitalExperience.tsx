import { motion } from 'framer-motion';
import { ArrowDown, RotateCcw } from 'lucide-react';
import { MotionFallback } from './MotionFallback';
import { ParallaxFrame } from '@/src/components/motion/ParallaxFrame';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { VISION_ASSETS } from '@/src/constants/vision';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

interface OrbitalExperienceProps {
  onReplayLaunch: () => void;
}

export function OrbitalExperience({ onReplayLaunch }: OrbitalExperienceProps) {
  const prefersReduced = useReducedMotionPref();

  const handleContinue = () => {
    document.getElementById('human-machine')?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      id="orbital-experience"
      aria-labelledby="orbital-heading"
      className="relative isolate flex min-h-[82vh] w-full items-center overflow-hidden border-t border-white/10 bg-[#02050B] py-24 sm:py-32"
    >
      {/* Subtle orbital backdrop transitioning from warm launch light into cool deep-space blue */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <ParallaxFrame className="h-[112%] w-full -mt-[6%]" offsetPx={20}>
          <motion.div
            animate={prefersReduced ? undefined : { scale: [1.02, 1.06, 1.02] }}
            transition={
              prefersReduced
                ? undefined
                : { duration: 30, repeat: Infinity, ease: 'easeInOut' }
            }
            className="h-full w-full will-change-transform"
          >
            <MotionFallback
              src={VISION_ASSETS.earthOrbit}
              alt="Earth's curved horizon viewed from low orbit with subtle blue atmospheric glow, white clouds, and a distant conceptual spacecraft."
              objectPosition="65% 55%"
              fallbackTitle="Earth Orbital Perspective Concept"
            />
          </motion.div>
        </ParallaxFrame>

        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'radial-gradient(1px 1px at 14% 22%, rgba(255,255,255,0.85) 0%, transparent 100%), radial-gradient(1px 1px at 32% 14%, rgba(226,242,255,0.75) 0%, transparent 100%), radial-gradient(1.5px 1.5px at 56% 18%, rgba(255,255,255,0.65) 0%, transparent 100%), radial-gradient(1px 1px at 78% 12%, rgba(186,230,253,0.8) 0%, transparent 100%), radial-gradient(1px 1px at 24% 38%, rgba(255,255,255,0.55) 0%, transparent 100%), radial-gradient(1px 1px at 88% 28%, rgba(255,255,255,0.65) 0%, transparent 100%)',
          }}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#02050B]/92 via-[#02050B]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050912] via-transparent to-[#02050B]/70"
        />
      </div>

      <Container className="relative z-10">
        <Reveal className="max-w-xl">
          <p className="text-xs font-medium tracking-[0.22em] text-[#7DD3FC] uppercase">
            Orbital Perspective
          </p>
          <h2
            id="orbital-heading"
            className="mt-4 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-balance text-white sm:text-5xl lg:text-[3.75rem]"
          >
            Beyond every boundary.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
            The technologies we explore today can inspire the ideas, skills, and innovations of
            tomorrow.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowDown className="h-4 w-4" aria-hidden="true" />}
              onClick={handleContinue}
            >
              Continue Exploring
            </Button>
            <button
              type="button"
              onClick={onReplayLaunch}
              className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap shrink-0 rounded-[var(--radius-sm)] border border-white/25 bg-[#04070D]/70 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/45 hover:bg-[#0D1524] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Replay Launch Sequence
            </button>
          </div>

          <p className="mt-8 text-xs text-white/55">
            Aspirational space imagery representing long-term scientific imagination.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
