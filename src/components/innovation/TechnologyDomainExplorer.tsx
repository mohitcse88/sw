import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useState, type KeyboardEvent } from 'react';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import { TECHNOLOGY_DOMAINS, type TechDomainId } from '@/src/constants/innovation';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { cn } from '@/src/utils/cn';

/**
 * Section 4 — Interactive 8-domain technology explorer with keyboard-navigable selector
 * rail and animated editorial detail showcase. Avoids repeating 8 identical cards.
 */
export function TechnologyDomainExplorer() {
  const [selectedId, setSelectedId] = useState<TechDomainId>(TECHNOLOGY_DOMAINS[0].id);
  const prefersReduced = useReducedMotionPref();

  const current =
    TECHNOLOGY_DOMAINS.find((d) => d.id === selectedId) ?? TECHNOLOGY_DOMAINS[0];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next = TECHNOLOGY_DOMAINS[(idx + 1) % TECHNOLOGY_DOMAINS.length];
      setSelectedId(next.id);
      document.getElementById(`innov-tab-${next.id}`)?.focus();
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev =
        TECHNOLOGY_DOMAINS[(idx - 1 + TECHNOLOGY_DOMAINS.length) % TECHNOLOGY_DOMAINS.length];
      setSelectedId(prev.id);
      document.getElementById(`innov-tab-${prev.id}`)?.focus();
    }
  };

  const scrollToDetail = () => {
    const el = document.getElementById(current.targetSectionId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="domain-explorer"
      aria-label="Interactive Technology Domain Explorer"
      className="relative scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker="EIGHT DOMAINS"
            title="Explore the technologies shaping our future."
            description="Select any domain to review how it fits within practical education, applied engineering, or future-facing conceptual exploration."
            accent="cyan"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Interactive Domain Selection Rail */}
          <div
            role="tablist"
            aria-label="Technology domains"
            className="flex flex-row gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0 lg:gap-0 lg:border-t lg:border-[var(--color-border-subtle)]"
          >
            {TECHNOLOGY_DOMAINS.map((domain, idx) => {
              const isSelected = domain.id === selectedId;
              return (
                <button
                  key={domain.id}
                  id={`innov-tab-${domain.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`innov-panel-${domain.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedId(domain.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={cn(
                    'flex cursor-pointer items-center justify-between gap-4 whitespace-nowrap shrink-0 rounded-[var(--radius-xs)] border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)] lg:whitespace-normal lg:rounded-none lg:border-x-0 lg:border-t-0 lg:border-b lg:px-3 lg:py-4',
                    isSelected
                      ? 'border-[var(--color-accent-cyan)]/60 bg-[var(--color-bg-tech-blue)]/80 text-[var(--color-text-primary)] lg:border-b-[var(--color-accent-cyan)]'
                      : 'border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]/50 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] lg:bg-transparent lg:hover:bg-[var(--color-bg-dark-navy)]/40'
                  )}
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <span className="font-mono text-xs tabular-nums text-[var(--color-accent-cyan)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="lg:hidden">{domain.shortName}</span>
                    <span className="hidden lg:inline">{domain.name}</span>
                  </span>
                  <span className="hidden text-[10px] uppercase tracking-[0.1em] text-[var(--color-text-muted)] lg:inline">
                    {domain.nature === 'Core Learning Domain'
                      ? 'Core'
                      : domain.nature === 'Applied Exploration'
                        ? 'Applied'
                        : 'Concept'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Animated Selected Domain Detail Stage */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                id={`innov-panel-${current.id}`}
                role="tabpanel"
                aria-labelledby={`innov-tab-${current.id}`}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: prefersReduced ? 0 : 0.34, ease: MOTION_EASING.smooth }}
                className="flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]/75"
              >
                <ImageOverlay
                  src={current.image}
                  alt={current.imageAlt}
                  aspectRatio="16/9"
                  treatment="cinematic-bottom"
                  className="rounded-none border-x-0 border-t-0"
                />

                <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-cyan)]">
                      {current.nature}
                    </p>
                    <h3 className="mt-2 type-subheading font-medium text-[var(--color-text-primary)]">
                      {current.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {current.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[var(--color-border-subtle)] pt-5 sm:grid-cols-2">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                          Learning & Engineering Areas
                        </p>
                        <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--color-text-secondary)]">
                          {current.areas.map((area) => (
                            <li key={area} className="flex items-center gap-2">
                              <span className="h-1 w-1 rounded-full bg-[var(--color-accent-cyan)]" aria-hidden="true" />
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                            Illustrative Application
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                            {current.illustrativeApplication}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                            Ecosystem Connection
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                            {current.ecosystemConnection}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-[var(--color-border-subtle)] pt-5">
                    <Button
                      variant="secondary"
                      size="sm"
                      rightIcon={<ArrowDown className="h-3.5 w-3.5" />}
                      onClick={scrollToDetail}
                    >
                      Explore {current.shortName} Deep Dive
                    </Button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
