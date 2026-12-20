import { cn } from '@/src/utils/cn';

interface BrandEmblemProps {
  className?: string;
  size?: number;
  monochrome?: boolean;
}

/**
 * Original Swarnim Inotecs geometric emblem.
 * Derived from precision orbital geometry and faceted metallic refraction:
 * an outer octagonal aerospace frame intersecting a gold apex node and cyan core.
 */
export function BrandEmblem({ className, size = 36, monochrome = false }: BrandEmblemProps) {
  const outerStroke = monochrome ? 'currentColor' : 'var(--color-text-primary)';
  const accentGold = monochrome ? 'currentColor' : 'var(--color-accent-gold)';
  const accentCyan = monochrome ? 'currentColor' : 'var(--color-accent-cyan)';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('shrink-0', className)}
      aria-hidden="true"
    >
      {/* Precision octagonal housing */}
      <path
        d="M20 3L33.5 10.75V29.25L20 37L6.5 29.25V10.75L20 3Z"
        stroke={outerStroke}
        strokeWidth="1.5"
        strokeOpacity={monochrome ? 0.9 : 0.72}
      />
      {/* Interlocking orbital vectors forming subtle 'S' structural symmetry */}
      <path
        d="M13.5 14.5L20 10.5L26.5 14.5L20 18.5L13.5 22.5L20 26.5L26.5 22.5"
        stroke={accentGold}
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Precision central telemetry node */}
      <rect
        x="18.25"
        y="18.25"
        width="3.5"
        height="3.5"
        transform="rotate(45 20 20)"
        fill={accentCyan}
      />
      {/* Upper directional axis mark */}
      <line x1="20" y1="3" x2="20" y2="7.5" stroke={accentCyan} strokeWidth="1.5" />
    </svg>
  );
}

interface BrandLockupProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  monochrome?: boolean;
  showSubline?: boolean;
}

export function BrandLockup({
  className,
  size = 'md',
  monochrome = false,
  showSubline = false,
}: BrandLockupProps) {
  const emblemSize = size === 'sm' ? 28 : size === 'lg' ? 48 : 36;
  const wordmarkClass =
    size === 'sm'
      ? 'text-base tracking-[-0.02em]'
      : size === 'lg'
        ? 'text-2xl tracking-[-0.025em]'
        : 'text-xl tracking-[-0.02em]';

  return (
    <div className={cn('inline-flex items-center gap-3', className)}>
      <BrandEmblem size={emblemSize} monochrome={monochrome} />
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            'font-semibold whitespace-nowrap text-[var(--color-text-primary)]',
            wordmarkClass
          )}
        >
          Swarnim <span className={monochrome ? '' : 'text-[var(--color-accent-gold)]'}>Inotecs</span>
        </span>
        {showSubline && (
          <span className="mt-1.5 text-xs tracking-[0.04em] text-[var(--color-text-muted)]">
            Education · Engineering · Innovation
          </span>
        )}
      </div>
    </div>
  );
}
