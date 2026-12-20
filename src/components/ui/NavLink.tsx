import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/src/utils/cn';

interface NavLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  active?: boolean;
}

/**
 * Clean typography navigation link with subtle bottom hairline underline on hover/active.
 */
export function NavLink({ children, active = false, className, ...props }: NavLinkProps) {
  return (
    <a
      className={cn(
        'group relative inline-flex items-center whitespace-nowrap shrink-0 py-2 type-nav font-medium transition-colors duration-[var(--duration-micro)] ease-[var(--ease-standard)]',
        active
          ? 'text-[var(--color-text-primary)]'
          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
        className
      )}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-x-0 bottom-0 h-px bg-[var(--color-accent-cyan)] transition-transform duration-[var(--duration-micro)] ease-[var(--ease-standard)] origin-left',
          active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        )}
      />
    </a>
  );
}
