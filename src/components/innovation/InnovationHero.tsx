import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useRef, useState, type PointerEvent } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { INNOVATION_ASSETS, INNOVATION_HERO_CONTENT } from '@/src/constants/innovation';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Section 1 — Cinematic Innovation & Technology hero with scroll parallax and
 * gentle pointer depth offset. Clearly marks laboratory photography as conceptual.
 */
export function InnovationHero() {
  const { navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();
  const heroRef = useRef<HTMLElement>(null);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ['0%', '0%'] : ['0%', '12%']
  );

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (prefersReduced || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x: nx * -14, y: ny * -10 });
  };

  const scrollToTechnologies = () => {
    const el = document.getElementById('domain-explorer');
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointerOffset({ x: 0, y: 0 })}
      aria-label="Innovation and Technology"
      className="relative flex min-h-[min(88svh,840px)] items-center overflow-hidden border-b border-[var(--color-border-subtle)] bg-[#070B12] pt-[calc(64px+3rem)] pb-16 md:pt-[calc(78px+4rem)] md:pb-24"
    >
      {/* Parallax Background Laboratory Visual */}
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 will-change-transform"
      >
        <motion.img
          src={INNOVATION_ASSETS.heroLab}
          alt={INNOVATION_ASSETS.heroLabAlt}
          referrerPolicy="no-referrer"
          loading="eager"
          fetchPriority="high"
          animate={
            prefersReduced ? undefined : { x: pointerOffset.x, y: pointerOffset.y }
          }
          transition={{ type: 'spring', stiffness: 70, damping: 24 }}
          className="h-full w-full object-cover object-[72%_45%]"
        />
      </motion.div>

      {/* Measured contrast scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(7,11,18,0.96) 0%, rgba(7,11,18,0.84) 38%, rgba(7,11,18,0.28) 68%, rgba(7,11,18,0.14) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070B12] to-transparent"
      />

      <Container className="relative z-10">
        <Reveal className="max-w-[600px]">
          <p className="text-[12px] md:text-[13px] font-semibold tracking-[0.14em] uppercase text-[var(--color-accent-cyan)]">
            {INNOVATION_HERO_CONTENT.eyebrow}
          </p>

          <h1
            className="mt-4 font-semibold tracking-[-0.03em] text-[var(--color-text-primary)]"
            style={{
              fontSize: 'clamp(2.35rem, 1.55rem + 2.4vw, 4.35rem)',
              lineHeight: 1.07,
              textWrap: 'balance',
            }}
          >
            Engineering the possibilities of{' '}
            <span className="text-[var(--color-accent-cyan)]">tomorrow</span>.
          </h1>

          <p className="mt-5 max-w-[54ch] type-body text-[var(--color-text-secondary)]">
            {INNOVATION_HERO_CONTENT.description}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowDown className="h-4 w-4" />}
              onClick={scrollToTechnologies}
              className="justify-center"
            >
              {INNOVATION_HERO_CONTENT.primaryCta}
            </Button>

            <Button
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate('/projects')}
              className="justify-center bg-[#070B12]/45 backdrop-blur-[4px] border-white/24 hover:bg-[var(--color-surface-hover)]/80"
            >
              {INNOVATION_HERO_CONTENT.secondaryCta}
            </Button>
          </div>

          <p className="mt-6 max-w-[52ch] text-xs leading-relaxed text-[var(--color-text-muted)]">
            {INNOVATION_HERO_CONTENT.conceptualNote}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
