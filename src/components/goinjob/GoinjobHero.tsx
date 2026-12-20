import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import {
  GOINJOB_ASSETS,
  GOINJOB_HERO_CONTENT,
  getGoinjobPlatformLink,
} from '@/src/constants/goinjob';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Section 1 — Full-width Goinjob hero featuring atmospheric dusk workspace photography,
 * restrained parallax depth, subtle architectural connection paths, and dual-audience CTAs.
 */
export function GoinjobHero() {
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

  const platformLink = getGoinjobPlatformLink('careers');

  const handleFindOpportunities = () => {
    if (platformLink.isExternal) {
      window.location.assign(platformLink.href);
    } else {
      navigate(platformLink.href);
    }
  };

  const handleExploreHiring = () => {
    const target = document.getElementById('employer-solutions');
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={heroRef}
      aria-label="Goinjob Employment and Careers"
      className="relative flex min-h-[min(86svh,820px)] items-center overflow-hidden border-b border-[var(--color-border-subtle)] bg-[#070B12] pt-[calc(64px+3rem)] pb-16 md:pt-[calc(78px+4rem)] md:pb-24"
    >
      {/* Parallax Background Workspace Photography */}
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-8 inset-x-0 will-change-transform"
      >
        <img
          src={GOINJOB_ASSETS.heroWorkspace}
          alt={GOINJOB_ASSETS.heroWorkspaceAlt}
          referrerPolicy="no-referrer"
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-[72%_35%]"
        />
      </motion.div>

      {/* Subtle animated architectural connection lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
        fill="none"
      >
        <motion.path
          d="M720 190 L1010 190 L1140 315 L1410 315"
          stroke="rgba(121, 177, 220, 0.52)"
          strokeWidth="1"
          initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: MOTION_EASING.smooth }}
        />
        <motion.path
          d="M760 610 L1050 610 L1185 475 L1430 475"
          stroke="rgba(122, 216, 243, 0.36)"
          strokeWidth="1"
          initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.18, ease: MOTION_EASING.smooth }}
        />
        <circle cx="1010" cy="190" r="3" fill="#79B1DC" />
        <circle cx="1140" cy="315" r="2.5" fill="#7AD8F3" />
        <circle cx="1050" cy="610" r="3" fill="#7AD8F3" />
      </svg>

      {/* Measured Contrast Scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(7,11,18,0.95) 0%, rgba(7,11,18,0.84) 40%, rgba(7,11,18,0.34) 70%, rgba(7,11,18,0.18) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070B12] to-transparent"
      />

      <Container className="relative z-10">
        <Reveal className="max-w-[600px]">
          <p className="text-[12px] md:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#79B1DC]">
            {GOINJOB_HERO_CONTENT.eyebrow}
          </p>

          <h1
            className="mt-4 font-semibold tracking-[-0.03em] text-[var(--color-text-primary)]"
            style={{
              fontSize: 'clamp(2.35rem, 1.55rem + 2.4vw, 4.35rem)',
              lineHeight: 1.07,
              textWrap: 'balance',
            }}
          >
            Connecting talent with{' '}
            <span className="text-[var(--color-accent-cyan)]">opportunity</span>.
          </h1>

          <p className="mt-5 max-w-[54ch] type-body text-[var(--color-text-secondary)]">
            {GOINJOB_HERO_CONTENT.description}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
            <Button
              variant="primary"
              size="lg"
              rightIcon={
                platformLink.isExternal ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )
              }
              onClick={handleFindOpportunities}
              className="justify-center"
            >
              {GOINJOB_HERO_CONTENT.primaryCta}
            </Button>

            <Button
              variant="secondary"
              size="lg"
              rightIcon={<ArrowDown className="h-4 w-4" />}
              onClick={handleExploreHiring}
              className="justify-center bg-[#070B12]/45 backdrop-blur-[4px] border-white/24 hover:bg-[var(--color-surface-hover)]/80"
            >
              {GOINJOB_HERO_CONTENT.secondaryCta}
            </Button>
          </div>

          {!platformLink.isExternal && (
            <p className="mt-5 max-w-[50ch] text-xs leading-relaxed text-[var(--color-text-muted)]">
              {GOINJOB_HERO_CONTENT.platformNote}
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
