import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useRef } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { EASYTOSHOP_ASSETS, EASYTOSHOP_HERO_CONTENT } from '@/src/constants/easytoshop';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Section 1 — Full-width cinematic EasyToShop showroom hero.
 * Preserves left negative space for typography and avoids artificial image distortion.
 */
export function EasyToShopHero() {
  const prefersReduced = useReducedMotionPref();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ['0%', '0%'] : ['0%', '11%']
  );

  const scrollToId = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={heroRef}
      aria-label="EasyToShop Innovation Marketplace"
      className="relative flex min-h-[min(88svh,840px)] items-center overflow-hidden border-b border-[var(--color-border-subtle)] bg-[#070B12] pt-[calc(64px+3rem)] pb-16 md:pt-[calc(78px+4rem)] md:pb-24"
    >
      {/* Parallax Background Showroom Photography */}
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-8 inset-x-0 will-change-transform"
      >
        <img
          src={EASYTOSHOP_ASSETS.heroShowroom}
          alt={EASYTOSHOP_ASSETS.heroShowroomAlt}
          referrerPolicy="no-referrer"
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-[74%_50%]"
        />
      </motion.div>

      {/* Subtle architectural gold-accent hairline beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF67]/35 to-transparent"
      />

      {/* Measured contrast scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(7,11,18,0.96) 0%, rgba(7,11,18,0.84) 38%, rgba(7,11,18,0.3) 68%, rgba(7,11,18,0.12) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070B12] to-transparent"
      />

      <Container className="relative z-10">
        <Reveal className="max-w-[590px]">
          <p className="text-[12px] md:text-[13px] font-semibold tracking-[0.14em] uppercase text-[var(--color-accent-gold)]">
            {EASYTOSHOP_HERO_CONTENT.eyebrow}
          </p>

          <h1
            className="mt-4 font-semibold tracking-[-0.03em] text-[var(--color-text-primary)]"
            style={{
              fontSize: 'clamp(2.35rem, 1.55rem + 2.4vw, 4.35rem)',
              lineHeight: 1.07,
              textWrap: 'balance',
            }}
          >
            Where ideas become{' '}
            <span className="text-[var(--color-accent-gold)]">real products</span>.
          </h1>

          <p className="mt-5 max-w-[52ch] type-body text-[var(--color-text-secondary)]">
            {EASYTOSHOP_HERO_CONTENT.description}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowDown className="h-4 w-4" />}
              onClick={() => scrollToId('innovation-showcase')}
              className="justify-center bg-[var(--color-accent-gold)] text-[#070B12] hover:bg-[#E1BF7A]"
            >
              {EASYTOSHOP_HERO_CONTENT.primaryCta}
            </Button>

            <Button
              variant="secondary"
              size="lg"
              rightIcon={<ArrowDown className="h-4 w-4" />}
              onClick={() => scrollToId('creator-participation')}
              className="justify-center bg-[#070B12]/45 backdrop-blur-[4px] border-white/24 hover:border-[#D4AF67]/50 hover:bg-[var(--color-surface-hover)]/80"
            >
              {EASYTOSHOP_HERO_CONTENT.secondaryCta}
            </Button>
          </div>

          <p className="mt-7 font-mono text-xs tracking-[0.08em] text-[var(--color-text-muted)]">
            {EASYTOSHOP_HERO_CONTENT.motto}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
