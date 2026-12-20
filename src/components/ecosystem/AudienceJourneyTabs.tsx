import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Button, Container, SectionHeading } from '@/src/components/ui';
import { AUDIENCE_JOURNEYS } from '@/src/constants/ecosystem';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { cn } from '@/src/utils/cn';

const accentText = {
  cyan: 'text-[#7AD8F3]',
  blue: 'text-[#79B1DC]',
  gold: 'text-[#D4AF67]',
};

const accentUnderline = {
  cyan: 'bg-[#7AD8F3]',
  blue: 'bg-[#79B1DC]',
  gold: 'bg-[#D4AF67]',
};

/**
 * Section 8 — Interactive Customer Journeys
 * Accessible keyboard-navigable 7-audience tab selector with scrollable mobile tab strip.
 */
export function AudienceJourneyTabs() {
  const { navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();
  const [selectedId, setSelectedId] = useState(AUDIENCE_JOURNEYS[0].id);

  const activeJourney =
    AUDIENCE_JOURNEYS.find((item) => item.id === selectedId) ?? AUDIENCE_JOURNEYS[0];

  const handleKeyDown = (event: React.KeyboardEvent, idx: number) => {
    let nextIdx = idx;
    if (event.key === 'ArrowRight') {
      nextIdx = (idx + 1) % AUDIENCE_JOURNEYS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + AUDIENCE_JOURNEYS.length) % AUDIENCE_JOURNEYS.length;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = AUDIENCE_JOURNEYS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const next = AUDIENCE_JOURNEYS[nextIdx];
    setSelectedId(next.id);
    document.getElementById(`audience-tab-${next.id}`)?.focus();
  };

  return (
    <section
      aria-label="Interactive customer journeys"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Interactive Customer Journeys"
            title="Different people. Connected possibilities."
            description="Select an audience to explore how Swarnim Inotecs may support its goals across education, employment, innovation, or partnership."
            accent="gold"
          />
        </Reveal>

        {/* Scrollable Accessible Tab Bar */}
        <div
          role="tablist"
          aria-label="Ecosystem audiences"
          className="mt-12 flex gap-1 overflow-x-auto border-b border-[var(--color-border-subtle)] pb-px"
        >
          {AUDIENCE_JOURNEYS.map((item, idx) => {
            const isSelected = item.id === selectedId;
            return (
              <button
                key={item.id}
                id={`audience-tab-${item.id}`}
                type="button"
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                aria-controls={`audience-panel-${item.id}`}
                onClick={() => setSelectedId(item.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={cn(
                  'relative min-h-[46px] shrink-0 whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors cursor-pointer',
                  isSelected
                    ? 'text-[var(--color-text-primary)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
                )}
              >
                {item.label}
                {isSelected && (
                  <motion.span
                    layoutId="audience-tab-indicator"
                    aria-hidden="true"
                    transition={{ duration: 0.24, ease: MOTION_EASING.standard }}
                    className={cn('absolute inset-x-0 bottom-0 h-[2px]', accentUnderline[item.accent])}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Audience Detail Panel */}
        <div className="mt-8 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#0B1421] p-7 md:p-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeJourney.id}
              id={`audience-panel-${activeJourney.id}`}
              role="tabpanel"
              aria-labelledby={`audience-tab-${activeJourney.id}`}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: prefersReduced ? 0.01 : 0.24, ease: MOTION_EASING.standard }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <p className={cn('text-xs font-semibold tracking-[0.1em] uppercase', accentText[activeJourney.accent])}>
                    Relevant Vertical · {activeJourney.vertical}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-[var(--color-text-primary)]">
                    {activeJourney.label}
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 border-t border-[var(--color-border-hairline)] pt-6">
                  <div>
                    <p className="text-xs font-medium text-[var(--color-text-muted)]">
                      Key Needs
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {activeJourney.needs}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[var(--color-text-muted)]">
                      How Swarnim Inotecs May Help
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {activeJourney.howWeHelp}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between gap-5 rounded-[var(--radius-sm)] border border-[var(--color-border-hairline)] bg-[#070B12] p-6">
                <div>
                  <p className="text-xs font-medium text-[var(--color-text-muted)]">
                    Suggested Next Action
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-primary)]">
                    {activeJourney.nextAction}
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="md"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => navigate(activeJourney.to)}
                  className="w-full justify-center"
                >
                  {activeJourney.ctaLabel}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
