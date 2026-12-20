import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { memo, useEffect, useRef } from 'react';
import { Button } from '@/src/components/ui';
import { useAppRouter } from '@/src/context/RouterContext';
import type { HeroSlideConfig } from '@/src/types/hero';
import { cn } from '@/src/utils/cn';
import { HERO_EASE_CINEMATIC } from './heroMotionEngine';

interface HeroContentProps {
  slide: HeroSlideConfig;
  transitionKey: number;
  transitionDirection: number;
  disableMotion: boolean;
}

const accentHighlightClass = {
  cyan: 'text-[var(--color-accent-cyan)]',
  amber: 'text-[var(--color-accent-amber)]',
  gold: 'text-[var(--color-accent-gold)]',
};

const accentRuleClass = {
  cyan: 'bg-[var(--color-accent-cyan)]',
  amber: 'bg-[var(--color-accent-amber)]',
  gold: 'bg-[var(--color-accent-gold)]',
};

const eyebrowAccentClass = {
  cyan: 'text-[var(--color-accent-cyan)]',
  amber: 'text-[var(--color-accent-amber)]',
  gold: 'text-[var(--color-accent-gold)]',
};

/**
 * Layer 7 — Editorial foreground hero copy with synchronized GSAP masked line reveals.
 * Stays crisp, left-aligned, and completely unaffected by background parallax.
 */
export const HeroContent = memo(function HeroContent({
  slide,
  transitionKey,
  transitionDirection,
  disableMotion,
}: HeroContentProps) {
  const { navigate } = useAppRouter();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const reveals = el.querySelectorAll<HTMLElement>('[data-hero-reveal]');
    const ruleEl = el.querySelector<HTMLElement>('[data-hero-rule]');

    if (disableMotion) {
      gsap.set(reveals, { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' });
      if (ruleEl) gsap.set(ruleEl, { scaleX: 1, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const yOffset = transitionDirection >= 0 ? 28 : -22;
      const tl = gsap.timeline({
        defaults: {
          ease: HERO_EASE_CINEMATIC,
          overwrite: 'auto',
        },
      });

      if (ruleEl) {
        tl.fromTo(
          ruleEl,
          { scaleX: 0, opacity: 0.4 },
          { scaleX: 1, opacity: 1, duration: 0.56, transformOrigin: '0% 50%' },
          0
        );
      }

      tl.fromTo(
        reveals,
        {
          y: yOffset,
          opacity: 0,
          clipPath: 'inset(0% 0% 18% 0%)',
        },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.72,
          stagger: 0.085,
        },
        0.04
      );
    }, el);

    return () => ctx.revert();
  }, [transitionKey, transitionDirection, disableMotion]);

  return (
    <div ref={rootRef} key={slide.id} className="max-w-[580px]">
      {/* Architectural Eyebrow + Animated Rule */}
      <div className="flex items-center gap-3 overflow-hidden">
        <span
          data-hero-rule
          aria-hidden="true"
          className={cn('h-[1px] w-7 shrink-0 origin-left', accentRuleClass[slide.accent])}
        />
        <p
          data-hero-reveal
          className={cn(
            'text-[12px] md:text-[13px] font-semibold tracking-[0.14em] uppercase will-change-transform',
            eyebrowAccentClass[slide.accent]
          )}
        >
          {slide.eyebrow}
        </p>
      </div>

      {/* Main Heading — 60-74px desktop, 36-46px mobile */}
      <div className="mt-4 md:mt-5 overflow-hidden">
        <h1
          data-hero-reveal
          className="font-semibold tracking-[-0.03em] text-[var(--color-text-primary)] will-change-transform"
          style={{
            fontSize: 'clamp(2.25rem, 1.4rem + 2.5vw, 4.5rem)',
            lineHeight: 1.07,
            textWrap: 'balance',
          }}
        >
          {slide.headingPrefix}
          <span className={accentHighlightClass[slide.accent]}>{slide.highlightedText}</span>
          {slide.headingSuffix}
        </h1>
      </div>

      {/* Description */}
      <div className="mt-5 md:mt-6 overflow-hidden">
        <p
          data-hero-reveal
          className="max-w-[52ch] text-[16px] md:text-[18px] leading-[1.62] text-[var(--color-text-secondary)] will-change-transform"
        >
          {slide.description}
        </p>
      </div>

      {/* Dual CTAs */}
      <div
        data-hero-reveal
        className="mt-8 md:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4 will-change-transform"
      >
        <Button
          variant="primary"
          size="lg"
          rightIcon={<ArrowRight className="h-4 w-4" />}
          onClick={() => navigate(slide.primaryCta.to)}
          className={cn(
            'justify-center whitespace-nowrap',
            slide.accent === 'amber' &&
              'bg-[var(--color-accent-amber)] text-[#070B12] hover:bg-[#F7DCAD]'
          )}
        >
          {slide.primaryCta.label}
        </Button>

        <Button
          variant="secondary"
          size="lg"
          onClick={() => navigate(slide.secondaryCta.to)}
          className="justify-center whitespace-nowrap bg-[#070B12]/55 border-white/24 hover:bg-[var(--color-surface-hover)]/85"
        >
          {slide.secondaryCta.label}
        </Button>
      </div>

      {/* Quiet aspirational note on Slide 3 */}
      {slide.aspirationalNote && (
        <p
          data-hero-reveal
          className="mt-6 text-[11.5px] tracking-[0.02em] text-[var(--color-text-muted)] will-change-transform"
        >
          {slide.aspirationalNote}
        </p>
      )}
    </div>
  );
});
