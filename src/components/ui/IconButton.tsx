import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/src/utils/cn';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'surface' | 'ghost';
}

const iconSizes = {
  sm: 'h-9 w-9 rounded-[var(--radius-xs)]',
  md: 'h-11 w-11 rounded-[var(--radius-sm)]',
  lg: 'h-12 w-12 rounded-[var(--radius-sm)]',
};

/**
 * Accessible square icon button enforcing comfortable touch targets and visible focus states.
 */
export function IconButton({
  children,
  size = 'md',
  variant = 'surface',
  className,
  type = 'button',
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex shrink-0 items-center justify-center cursor-pointer transition-[background-color,border-color,color,transform] duration-[var(--duration-micro)] ease-[var(--ease-standard)] active:scale-[0.96]',
        'disabled:opacity-45 disabled:pointer-events-none',
        variant === 'surface'
          ? 'border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)]'
          : 'border border-transparent bg-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]',
        iconSizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
