import { cn } from '@/src/utils/cn';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  accent?: 'cyan' | 'gold' | 'amber';
  level?: 'h1' | 'h2' | 'h3';
  className?: string;
}

const kickerColorMap = {
  cyan: 'text-[var(--color-accent-cyan)]',
  gold: 'text-[var(--color-accent-gold)]',
  amber: 'text-[var(--color-accent-amber)]',
};

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  accent = 'cyan',
  level = 'h2',
  className,
}: SectionHeadingProps) {
  const HeadingTag = level;
  const headingScale =
    level === 'h1' ? 'type-page font-semibold' : level === 'h3' ? 'type-subheading font-medium' : 'type-section font-medium';

  return (
    <div
      className={cn(
        'flex flex-col',
        align === 'center' ? 'items-center text-center mx-auto max-w-2xl' : 'items-start max-w-3xl',
        className
      )}
    >
      {kicker && (
        <p className={cn('type-label font-medium mb-3', kickerColorMap[accent])}>
          {kicker}
        </p>
      )}
      <HeadingTag className={cn(headingScale, 'text-[var(--color-text-primary)]')}>
        {title}
      </HeadingTag>
      {description && (
        <p
          className={cn(
            'type-body text-[var(--color-text-secondary)] mt-4',
            align === 'center' ? 'max-w-[60ch]' : 'max-w-[65ch]'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
