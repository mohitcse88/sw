import { cn } from '@/src/utils/cn';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('skeleton-shimmer rounded-[var(--radius-xs)]', className)}
    />
  );
}

export function CardSkeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-label="Loading placeholder"
      role="status"
      className={cn(
        'rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-6',
        className
      )}
    >
      <Skeleton className="aspect-[16/9] w-full rounded-[var(--radius-sm)]" />
      <Skeleton className="mt-5 h-3 w-24" />
      <Skeleton className="mt-3 h-5 w-3/4" />
      <Skeleton className="mt-3 h-3.5 w-full" />
      <Skeleton className="mt-2 h-3.5 w-5/6" />
    </div>
  );
}
