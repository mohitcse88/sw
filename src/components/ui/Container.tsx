import type { ElementType, ReactNode } from 'react';
import { cn } from '@/src/utils/cn';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  narrow?: boolean;
}

export function Container({
  children,
  className,
  as: Component = 'div',
  narrow = false,
}: ContainerProps) {
  return (
    <Component
      className={cn(
        'mx-auto w-full px-[var(--container-gutter)]',
        narrow ? 'max-w-[1080px]' : 'max-w-[var(--container-max)]',
        className
      )}
    >
      {children}
    </Component>
  );
}

interface GridProps {
  children: ReactNode;
  className?: string;
}

/**
 * Responsive 12-column architectural grid matching design-system tokens.
 */
export function Grid({ children, className }: GridProps) {
  return (
    <div className={cn('grid grid-cols-1 gap-6 md:grid-cols-6 lg:grid-cols-12', className)}>
      {children}
    </div>
  );
}
