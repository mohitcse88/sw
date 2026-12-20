import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useState, type KeyboardEvent } from 'react';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import {
  GOINJOB_AUDIENCES,
  getGoinjobPlatformLink,
  type AudienceKey,
} from '@/src/constants/goinjob';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { cn } from '@/src/utils/cn';

/**
 * Section 4 — Interactive audience selector toggling smoothly between Job Seekers and Employers.
 * Supports pointer, touch, and Left/Right keyboard tab navigation.
 */
export function EmploymentAudienceTabs() {
  const [activeId, setActiveId] = useState<AudienceKey>('seekers');
  const { navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();

  const activeAudience =
    GOINJOB_AUDIENCES.find((item) => item.id === activeId) ?? GOINJOB_AUDIENCES[0];
  const ctaLink = getGoinjobPlatformLink(activeAudience.inquiryTopic);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const nextIndex =
        event.key === 'ArrowRight'
          ? (currentIndex + 1) % GOINJOB_AUDIENCES.length
          : (currentIndex - 1 + GOINJOB_AUDIENCES.length) % GOINJOB_AUDIENCES.length;
      const nextAudience = GOINJOB_AUDIENCES[nextIndex];
      setActiveId(nextAudience.id);
      document.getElementById(`goinjob-tab-${nextAudience.id}`)?.focus();
    }
  };

  const handleCtaClick = () => {
    if (ctaLink.isExternal) {
      window.location.assign(ctaLink.href);
    } else {
      navigate(ctaLink.href);
    }
  };

  return (
    <section
      id="employment-audiences"
      aria-label="Who Goinjob Serves"
      className="relative scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              kicker="TWO PERSPECTIVES"
              title="Built for people. Designed for opportunity."
              description="Explore how Goinjob frames meaningful employment connections from the perspective of both job seekers and employers."
              accent="cyan"
            />
          </Reveal>

          {/* Single-row interactive tab selector */}
          <div
            role="tablist"
            aria-label="Select audience perspective"
            className="inline-flex shrink-0 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-1"
          >
            {GOINJOB_AUDIENCES.map((audience, index) => {
              const isSelected = audience.id === activeId;
              return (
                <button
                  key={audience.id}
                  id={`goinjob-tab-${audience.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`goinjob-panel-${audience.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveId(audience.id)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={cn(
                    'relative cursor-pointer whitespace-nowrap shrink-0 rounded-[var(--radius-xs)] px-5 py-2.5 text-sm font-medium transition-colors duration-[var(--duration-micro)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]',
                    isSelected
                      ? 'text-[var(--color-text-inverse)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="goinjob-audience-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[var(--radius-xs)] bg-[#79B1DC]"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                    />
                  )}
                  <span className="relative z-10">{audience.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeAudience.id}
              id={`goinjob-panel-${activeAudience.id}`}
              role="tabpanel"
              aria-labelledby={`goinjob-tab-${activeAudience.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: prefersReduced ? 0 : 0.34, ease: MOTION_EASING.smooth }}
              className="grid grid-cols-1 items-center gap-10 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]/75 p-6 md:p-10 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-6">
                <ImageOverlay
                  src={activeAudience.image}
                  alt={activeAudience.imageAlt}
                  aspectRatio="4/3"
                  treatment="subtle-vignette"
                />
              </div>

              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#79B1DC]">
                  {activeAudience.kicker}
                </p>
                <h3 className="mt-3 type-subheading font-medium text-[var(--color-text-primary)]">
                  {activeAudience.title}
                </h3>
                <p className="mt-4 type-body text-[var(--color-text-secondary)]">
                  {activeAudience.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-[var(--color-border-subtle)] pt-6">
                  {activeAudience.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Button
                    variant="primary"
                    size="md"
                    rightIcon={
                      ctaLink.isExternal ? (
                        <ArrowUpRight className="h-4 w-4" />
                      ) : (
                        <ArrowRight className="h-4 w-4" />
                      )
                    }
                    onClick={handleCtaClick}
                  >
                    {activeAudience.ctaLabel}
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
