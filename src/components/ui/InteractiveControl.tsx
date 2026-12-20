import { cn } from '@/src/utils/cn';

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  options: readonly SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-1',
        className
      )}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              'min-h-[36px] whitespace-nowrap shrink-0 rounded-[var(--radius-xs)] px-3.5 py-1.5 text-xs font-medium cursor-pointer transition-[background-color,color] duration-[var(--duration-micro)] ease-[var(--ease-standard)]',
              selected
                ? 'bg-[var(--color-surface-hover)] text-[var(--color-text-primary)]'
                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  className?: string;
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
  className,
}: ToggleSwitchProps) {
  return (
    <label className={cn('inline-flex items-center gap-3 cursor-pointer select-none', className)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-[var(--duration-micro)] ease-[var(--ease-standard)] cursor-pointer',
          checked
            ? 'bg-[var(--color-accent-cyan-muted)] border-[var(--color-accent-cyan-border)]'
            : 'bg-[var(--color-surface-elevated)] border-[var(--color-border-strong)]'
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'inline-block h-4 w-4 rounded-full transition-transform duration-[var(--duration-micro)] ease-[var(--ease-standard)]',
            checked
              ? 'translate-x-[22px] bg-[var(--color-accent-cyan)]'
              : 'translate-x-[3px] bg-[var(--color-text-muted)]'
          )}
        />
      </button>
      <span className="flex flex-col">
        <span className="text-sm font-medium text-[var(--color-text-primary)] leading-tight">
          {label}
        </span>
        {description && (
          <span className="text-xs text-[var(--color-text-muted)] mt-0.5">{description}</span>
        )}
      </span>
    </label>
  );
}
