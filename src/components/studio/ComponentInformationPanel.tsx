import { AnimatePresence, motion } from 'framer-motion';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import type { StudioModelDefinition } from '@/src/types/studio';
import { cn } from '@/src/utils/cn';

interface ComponentInformationPanelProps {
  model: StudioModelDefinition;
  selectedComponentId: string | null;
  onSelectComponent: (id: string | null) => void;
}

/**
 * Contextual side panel (~32% desktop width, stacked on mobile) displaying
 * model overview or selected component details plus an accessible HTML component list
 * mirroring every 3D hotspot.
 */
export function ComponentInformationPanel({
  model,
  selectedComponentId,
  onSelectComponent,
}: ComponentInformationPanelProps) {
  const prefersReduced = useReducedMotionPref();
  const activeComponent =
    model.components.find((c) => c.id === selectedComponentId) ?? null;

  return (
    <aside
      aria-label="Model and component details"
      className="flex h-full flex-col justify-between border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-6 lg:border-t-0 lg:border-l lg:p-7"
    >
      <div>
        {/* Active Context Card */}
        <div aria-live="polite" className="min-h-[175px]">
          <AnimatePresence mode="wait">
            {activeComponent ? (
              <motion.div
                key={activeComponent.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: prefersReduced ? 0 : 0.22, ease: MOTION_EASING.smooth }}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-cyan)]">
                    {activeComponent.category}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectComponent(null)}
                    className="cursor-pointer text-[11px] font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-primary)]"
                  >
                    Overview
                  </button>
                </div>
                <h3 className="mt-2.5 text-xl font-medium tracking-[-0.015em] text-[var(--color-text-primary)]">
                  {activeComponent.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {activeComponent.description}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={model.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: prefersReduced ? 0 : 0.22, ease: MOTION_EASING.smooth }}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-gold)]">
                  {model.category}
                </p>
                <h3 className="mt-2.5 text-xl font-medium tracking-[-0.015em] text-[var(--color-text-primary)]">
                  {model.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {model.overview}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-muted)]">
                  {model.instructions}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Accessible HTML Component List (Full parity with 3D hotspots) */}
        <div className="mt-6 border-t border-[var(--color-border-subtle)] pt-5">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
            Subsystems & Components
          </p>
          <ul className="divide-y divide-[var(--color-border-subtle)]">
            {model.components.map((comp, idx) => {
              const isSelected = comp.id === selectedComponentId;
              return (
                <li key={comp.id}>
                  <button
                    type="button"
                    onClick={() => onSelectComponent(isSelected ? null : comp.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      'flex w-full cursor-pointer items-center justify-between gap-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]',
                      isSelected
                        ? 'font-medium text-[var(--color-accent-cyan)]'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{comp.name}</span>
                    </span>
                    <span className="text-[11px] text-[var(--color-text-muted)]">
                      {isSelected ? 'Selected' : 'Inspect'}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Honest Conceptual Disclaimer */}
      <p className="mt-6 border-t border-[var(--color-border-subtle)] pt-4 text-[11.5px] leading-relaxed text-[var(--color-text-muted)]">
        {model.disclaimer}
      </p>
    </aside>
  );
}
