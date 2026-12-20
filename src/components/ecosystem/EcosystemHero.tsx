import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { ECOSYSTEM_ASSETS } from '@/src/constants/ecosystem';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

interface EcosystemHeroProps {
  onExploreClick: () => void;
}

/**
 * Section 1 — Distinctive full-width hero for /ecosystem.
 * Original futuristic technology campus backdrop with depth parallax and restrained linear connection lines.
 */
export function EcosystemHero({ onExploreClick }: EcosystemHeroProps) {
  const { navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ['0%', '0%'] : ['0%', '12%']
  );

  return (
    <section
      ref={heroRef}
      aria-label="Our Business Ecosystem"
      className="relative flex min-h-[min(86svh,820px)] items-center overflow-hidden border-b border-[var(--color-border-subtle)] bg-[#070B12] pt-[calc(64px+3rem)] pb-16 md:pt-[calc(78px+4rem)] md:pb-24"
    >
      {/* Parallax Background Campus Photography */}
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-8 inset-x-0 will-change-transform"
      >
        <img
          src={ECOSYSTEM_ASSETS.heroNetwork}
          alt="Multi-level futuristic technology innovation atrium linking engineering laboratories, robotics arms, compute systems, and prototyping studios"
          referrerPolicy="no-referrer"
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-[70%_45%]"
        />
      </motion.div>

      {/* Subtle architectural connection line overlay */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        fill="none"
      >
        <path
          d="M680 180 L980 180 L1120 320 L1380 320"
          stroke="rgba(122,216,243,0.45)"
          strokeWidth="1"
        />
        <path
          d="M720 620 L1020 620 L1160 480 L1420 480"
          stroke="rgba(212,175,103,0.4)"
          strokeWidth="1"
        />
        <circle cx="980" cy="180" r="3" fill="#7AD8F3" />
        <circle cx="1120" cy="320" r="3" fill="#7AD8F3" />
        <circle cx="1020" cy="620" r="3" fill="#D4AF67" />
      </svg>

      {/* Measured Readability Scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(7,11,18,0.94) 0%, rgba(7,11,18,0.78) 38%, rgba(7,11,18,0.28) 68%, rgba(7,11,18,0.14) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070B12] to-transparent"
      />

      <Container className="relative z-10">
        <Reveal className="max-w-[580px]">
          <p className="text-[12px] md:text-[13px] font-semibold tracking-[0.14em] uppercase text-[var(--color-accent-cyan)]">
            OUR BUSINESS ECOSYSTEM
          </p>
          <h1
            className="mt-4 font-semibold tracking-[-0.03em] text-[var(--color-text-primary)]"
            style={{
              fontSize: 'clamp(2.35rem, 1.55rem + 2.4vw, 4.35rem)',
              lineHeight: 1.07,
              textWrap: 'balance',
            }}
          >
            One vision. Three connected{' '}
            <span className="text-[var(--color-accent-gold)]">ventures</span>.
          </h1>
          <p className="mt-5 max-w-[52ch] type-body text-[var(--color-text-secondary)]">
            Swarnim Inotecs brings education, employment, innovation, and enterprise together through a connected ecosystem designed to empower human potential.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowDown className="h-4 w-4" />}
              onClick={onExploreClick}
              className="justify-center"
            >
              Explore Our Ecosystem
            </Button>
            <Button
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate('/about')}
              className="justify-center bg-[#070B12]/40 backdrop-blur-[4px] border-white/24 hover:bg-[var(--color-surface-hover)]/80"
            >
              Discover Our Purpose
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
