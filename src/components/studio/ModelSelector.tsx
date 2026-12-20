import { motion } from 'framer-motion';
import type { KeyboardEvent } from 'react';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import type { StudioModelDefinition, StudioModelId } from '@/src/types/studio';
import { cn } from '@/src/utils/cn';

interface ModelSelectorProps {
  models: readonly StudioModelDefinition[];
  activeModelId: StudioModelId;
  onSelect: (id: StudioModelId) => void;
}

/**
 * Accessible horizontal object selector switching between Drone, Humanoid Robot,
 * and Electronics Board models.
 */
export function ModelSelector({ models, activeModelId, onSelect }: ModelSelectorProps) {
  const prefersReduced = useReducedMotionPref();

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const nextIdx =
        event.key === 'ArrowRight'
          ? (idx + 1) % models.length
          : (idx - 1 + models.length) % models.length;
      const next = models[nextIdx];
      onSelect(next.id);
      document.getElementById(`studio-model-tab-${next.id}`)?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label="Select 3D Engineering Model"
      className="inline-flex max-w-full overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-1"
    >
      {models.map((model, idx) => {
        const isActive = model.id === activeModelId;
        return (
          <button
            key={model.id}
            id={`studio-model-tab-${model.id}`}
            role="tab"
            type="button"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onSelect(model.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={cn(
              'relative cursor-pointer whitespace-nowrap shrink-0 rounded-[var(--radius-xs)] px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]',
              isActive
                ? 'text-[var(--color-text-inverse)]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            )}
          >
            {isActive && (
              <motion.span
                layoutId="studio-model-indicator"
                aria-hidden="true"
                className="absolute inset-0 rounded-[var(--radius-xs)] bg-[var(--color-accent-cyan)]"
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 420, damping: 34 }
                }
              />
            )}
            <span className="relative z-10">{model.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
}
