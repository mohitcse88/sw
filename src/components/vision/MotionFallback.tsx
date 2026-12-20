import { ImageOff } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/src/utils/cn';

interface MotionFallbackProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Resilient media surface complying with the Zero-Broken-Image policy.
 * Displays an atmospheric CSS gradient fallback if a media frame fails to load.
 */
export function MotionFallback({
  src,
  alt,
  className,
  imgClassName,
  objectPosition = 'center center',
  fallbackTitle = 'Conceptual Visual',
  loading = 'lazy',
}: MotionFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0A1322] via-[#070B12] to-[#12101A] p-6 text-center',
          className
        )}
      >
        <ImageOff className="h-6 w-6 text-[var(--color-text-muted)]" aria-hidden="true" />
        <p className="mt-3 text-xs font-medium text-[var(--color-text-secondary)]">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <div className={cn('relative h-full w-full overflow-hidden', className)}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        style={{ objectPosition }}
        onError={() => setHasError(true)}
        className={cn('h-full w-full object-cover', imgClassName)}
      />
    </div>
  );
}
