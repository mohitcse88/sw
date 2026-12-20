import { Briefcase, Cpu, GraduationCap } from 'lucide-react';
import type { EcosystemBusinessProfile } from '@/src/constants/ecosystem';
import { cn } from '@/src/utils/cn';

interface BusinessNodeProps {
  business: EcosystemBusinessProfile;
  selected: boolean;
  onSelect: () => void;
  positionClassName?: string;
  compact?: boolean;
}

const NODE_ICON_MAP = {
  academy: GraduationCap,
  goinjob: Briefcase,
  easytoshop: Cpu,
};

const accentStyles = {
  cyan: {
    selected:
      'border-[#7AD8F3]/70 bg-[#0D2535]/95 shadow-[0_14px_38px_-14px_rgba(122,216,243,0.42)]',
    idle: 'border-white/14 bg-[#0B1421]/92 hover:border-[#7AD8F3]/45 hover:bg-[#102333]',
    icon: 'text-[#7AD8F3]',
    dot: 'bg-[#7AD8F3]',
  },
  blue: {
    selected:
      'border-[#79B1DC]/70 bg-[#102336]/95 shadow-[0_14px_38px_-14px_rgba(121,177,220,0.38)]',
    idle: 'border-white/14 bg-[#0B1421]/92 hover:border-[#79B1DC]/45 hover:bg-[#112438]',
    icon: 'text-[#79B1DC]',
    dot: 'bg-[#79B1DC]',
  },
  gold: {
    selected:
      'border-[#D4AF67]/70 bg-[#231E14]/95 shadow-[0_14px_38px_-14px_rgba(212,175,103,0.38)]',
    idle: 'border-white/14 bg-[#0B1421]/92 hover:border-[#D4AF67]/45 hover:bg-[#1C1A16]',
    icon: 'text-[#D4AF67]',
    dot: 'bg-[#D4AF67]',
  },
};

/**
 * Accessible interactive business node kept stationary for reliable clicking/tapping
 * while participating in the layered orbital depth scene.
 */
export function BusinessNode({
  business,
  selected,
  onSelect,
  positionClassName,
  compact = false,
}: BusinessNodeProps) {
  const Icon = NODE_ICON_MAP[business.id];
  const styles = accentStyles[business.accent];

  if (compact) {
    return (
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={selected}
        className={cn(
          'flex min-h-[56px] w-full items-center gap-3.5 rounded-[var(--radius-sm)] border px-4 py-3 text-left transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer',
          selected ? styles.selected : styles.idle
        )}
      >
        <div
          className={cn(
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border border-white/12 bg-[#070B12]/70',
            styles.icon
          )}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-[var(--color-text-primary)] truncate">
            {business.name}
          </p>
          <p className="text-xs text-[var(--color-text-muted)] truncate">
            {business.shortLabel}
          </p>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={onSelect}
      aria-pressed={selected}
      className={cn(
        'absolute z-20 flex w-[166px] flex-col items-center gap-2 rounded-[var(--radius-sm)] border px-4 py-3.5 text-center backdrop-blur-md transition-[background-color,border-color,box-shadow,transform] duration-250 ease-[var(--ease-standard)] cursor-pointer',
        positionClassName,
        selected ? cn(styles.selected, 'scale-[1.04]') : styles.idle
      )}
    >
      <div
        className={cn(
          'flex h-9 w-9 items-center justify-center rounded-[var(--radius-xs)] border border-white/12 bg-[#070B12]/75',
          styles.icon
        )}
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </div>
      <div>
        <p className="text-[13.5px] font-semibold text-[var(--color-text-primary)] whitespace-nowrap">
          {business.name}
        </p>
        <p className="mt-0.5 text-[11px] text-[var(--color-text-muted)] whitespace-nowrap">
          {business.shortLabel}
        </p>
      </div>
    </button>
  );
}
