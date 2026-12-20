import { cn } from '@/src/utils/cn';

interface DividerProps {
  className?: string;
  variant?: 'hairline' | 'accent' | 'gold';
  orientation?: 'horizontal' | 'vertical';
}

export function Divider({
  className,
  variant = 'hairline',
  orientation = 'horizontal',
}: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn('w-px self-stretch bg-[var(--color-border-subtle)]', className)}
      />
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={cn(
        'h-px w-full',
        variant === 'hairline' && 'bg-[var(--color-border-subtle)]',
        variant === 'accent' &&
          'bg-gradient-to-r from-[var(--color-accent-cyan-border)] via-[var(--color-border-subtle)] to-transparent',
        variant === 'gold' &&
          'bg-gradient-to-r from-[var(--color-accent-gold-border)] via-[var(--color-border-subtle)] to-transparent',
        className
      )}
    />
  );
}
