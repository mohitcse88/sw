import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import {
  EASYTOSHOP_ASSETS,
  EASYTOSHOP_CTA_CONTENT,
  getEasyToShopLink,
} from '@/src/constants/easytoshop';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Section 14 — Cinematic closing CTA band set inside a blue-hour engineering studio.
 */
export function MarketplaceCTA() {
  const { navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();
  const bandRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ['0%', '0%'] : ['-6%', '6%']
  );

  const creatorLink = getEasyToShopLink('creators');
  const partnerLink = getEasyToShopLink('partnerships');

  const handleNav = (link: { href: string; isExternal: boolean }) => {
    if (link.isExternal) {
      window.location.assign(link.href);
    } else {
      navigate(link.href);
    }
  };

  return (
    <section
      ref={bandRef}
      aria-label="Connect with EasyToShop"
      className="relative flex min-h-[min(64svh,580px)] items-center overflow-hidden bg-[#070B12] py-24 md:py-32"
    >
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-10 inset-x-0 will-change-transform"
      >
        <img
          src={EASYTOSHOP_ASSETS.studioClosing}
          alt={EASYTOSHOP_ASSETS.studioClosingAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Measured dark readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(7,11,18,0.86) 0%, rgba(11,20,33,0.76) 48%, rgba(7,11,18,0.94) 100%)',
        }}
      />

      <Container narrow className="relative z-10">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-gold)]">
            {EASYTOSHOP_CTA_CONTENT.kicker}
          </p>
          <h2
            className="mt-4 font-medium tracking-[-0.025em] text-[var(--color-text-primary)]"
            style={{
              fontSize: 'clamp(2.1rem, 1.4rem + 2vw, 3.45rem)',
              lineHeight: 1.1,
              textWrap: 'balance',
            }}
          >
            {EASYTOSHOP_CTA_CONTENT.title}
          </h2>
          <p className="mx-auto mt-5 max-w-[58ch] type-body text-[var(--color-text-secondary)]">
            {EASYTOSHOP_CTA_CONTENT.description}
          </p>

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => handleNav(creatorLink)}
              className="justify-center bg-[var(--color-accent-gold)] text-[#070B12] hover:bg-[#E1BF7A]"
            >
              {EASYTOSHOP_CTA_CONTENT.primaryCta}
            </Button>

            <Button
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => handleNav(partnerLink)}
              className="justify-center bg-[#070B12]/45 backdrop-blur-[4px] border-white/24 hover:border-[#D4AF67]/50 hover:bg-[var(--color-surface-hover)]/80"
            >
              {EASYTOSHOP_CTA_CONTENT.secondaryCta}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
