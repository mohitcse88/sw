import { cn } from '@/src/utils/cn';

interface TechnologyTagsProps {
  tags: readonly string[];
  maxVisible?: number;
  className?: string;
}

/**
 * Understated inline technology tag list without heavy pill clutter.
 */
export function TechnologyTags({ tags, maxVisible, className }: TechnologyTagsProps) {
  const visible = typeof maxVisible === 'number' ? tags.slice(0, maxVisible) : tags;
  const remaining = typeof maxVisible === 'number' ? Math.max(0, tags.length - maxVisible) : 0;

  return (
    <ul
      aria-label="Related technologies"
      className={cn('flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-[var(--color-text-muted)]', className)}
    >
      {visible.map((tag, index) => (
        <li key={tag} className="inline-flex items-center gap-2">
          {index > 0 && (
            <span aria-hidden="true" className="text-[var(--color-border-strong)]">
              ·
            </span>
          )}
          <span className="font-mono text-[11px] tracking-tight text-[var(--color-text-secondary)]">
            {tag}
          </span>
        </li>
      ))}
      {remaining > 0 && (
        <li className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="text-[var(--color-border-strong)]">
            ·
          </span>
          <span className="font-mono text-[11px] tabular-nums text-[var(--color-text-muted)]">
            +{remaining} more
          </span>
        </li>
      )}
    </ul>
  );
}
