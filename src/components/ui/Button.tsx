import { Loader2 } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/src/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'minimal' | 'icon';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  /** Optional override to showcase visual states inside the design system preview */
  forceState?: 'hover' | 'focus' | 'active';
}

const variantBaseStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-accent-cyan)] text-[var(--color-text-inverse)] font-semibold border border-transparent hover:bg-[var(--color-accent-cyan-hover)] active:scale-[0.985]',
  secondary:
    'bg-transparent text-[var(--color-text-primary)] font-medium border border-[var(--color-border-strong)] hover:bg-[var(--color-surface-hover)] hover:border-[var(--color-accent-cyan-border)] active:scale-[0.985]',
  minimal:
    'bg-transparent text-[var(--color-text-secondary)] font-medium border border-transparent hover:text-[var(--color-text-primary)] active:text-[var(--color-accent-cyan)] px-1',
  icon:
    'bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)] border border-[var(--color-border-subtle)] hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-strong)] active:scale-[0.96]',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-4 py-2 text-xs gap-2 rounded-[var(--radius-xs)]',
  md: 'min-h-[44px] px-5 py-2.5 text-sm gap-2 rounded-[var(--radius-sm)]',
  lg: 'min-h-[48px] px-6 py-3 text-sm gap-2.5 rounded-[var(--radius-sm)]',
};

const iconSizeStyles: Record<ButtonSize, string> = {
  sm: 'h-[38px] w-[38px] rounded-[var(--radius-xs)]',
  md: 'h-[44px] w-[44px] rounded-[var(--radius-sm)]',
  lg: 'h-[48px] w-[48px] rounded-[var(--radius-sm)]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  forceState,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const forcedClasses =
    forceState === 'hover'
      ? variant === 'primary'
        ? 'bg-[var(--color-accent-cyan-hover)]'
        : variant === 'secondary' || variant === 'icon'
          ? 'bg-[var(--color-surface-hover)] border-[var(--color-accent-cyan-border)] text-[var(--color-text-primary)]'
          : 'text-[var(--color-text-primary)] underline underline-offset-4 decoration-[var(--color-accent-cyan)]'
      : forceState === 'focus'
        ? 'shadow-[var(--shadow-focus-cyan)]'
        : forceState === 'active'
          ? variant === 'primary'
            ? 'bg-[#63C8E6] scale-[0.98]'
            : 'bg-[#132232] scale-[0.98]'
          : '';

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap shrink-0 select-none cursor-pointer transition-[background-color,border-color,color,transform,box-shadow] duration-[var(--duration-micro)] ease-[var(--ease-standard)]',
        'disabled:opacity-45 disabled:cursor-not-allowed disabled:pointer-events-none',
        variantBaseStyles[variant],
        variant === 'icon' ? iconSizeStyles[size] : sizeStyles[size],
        forcedClasses,
        className
      )}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
          {variant !== 'icon' && <span>{children}</span>}
        </>
      ) : (
        <>
          {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
        </>
      )}
    </button>
  );
}
