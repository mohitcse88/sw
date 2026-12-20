import { ImageOff } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { cn } from '@/src/utils/cn';

export type OverlayTreatment = 'none' | 'cinematic-bottom' | 'cinematic-left' | 'subtle-vignette' | 'amber-horizon';

interface ImageOverlayProps {
  src?: string;
  alt: string;
  aspectRatio?: '16/9' | '4/3' | '3/2' | '1/1';
  treatment?: OverlayTreatment;
  children?: ReactNode;
  className?: string;
  imageClassName?: string;
  zoomOnHover?: boolean;
}

const aspectMap = {
  '16/9': 'aspect-[16/9]',
  '4/3': 'aspect-[4/3]',
  '3/2': 'aspect-[3/2]',
  '1/1': 'aspect-square',
};

const treatmentStyles: Record<OverlayTreatment, string> = {
  none: '',
  'cinematic-bottom':
    'bg-gradient-to-t from-[#070B12]/95 via-[#070B12]/48 to-transparent',
  'cinematic-left':
    'bg-gradient-to-r from-[#070B12]/92 via-[#070B12]/55 to-transparent',
  'subtle-vignette':
    'bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(7,11,18,0.78)_100%)]',
  'amber-horizon':
    'bg-gradient-to-t from-[#070B12]/95 via-[#102333]/30 to-[#F4CF93]/10',
};

/**
 * Resilient media surface with measured contrast scrims and automatic CSS/SVG fallback
 * so no broken image frame can ever appear.
 */
export function ImageOverlay({
  src,
  alt,
  aspectRatio = '16/9',
  treatment = 'cinematic-bottom',
  children,
  className,
  imageClassName,
  zoomOnHover = false,
}: ImageOverlayProps) {
  const [hasError, setHasError] = useState(false);
  const showFallback = !src || hasError;

  return (
    <div
      className={cn(
        'group relative w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]',
        aspectMap[aspectRatio],
        className
      )}
    >
      {!showFallback ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={cn(
            'h-full w-full object-cover transition-transform duration-[var(--duration-reveal)] ease-[var(--ease-smooth)]',
            zoomOnHover && 'group-hover:scale-[1.035]',
            imageClassName
          )}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
          style={{
            background:
              'radial-gradient(circle at 30% 25%, rgba(16, 35, 51, 0.9), rgba(7, 11, 18, 0.98) 70%)',
          }}
        >
          <ImageOff className="h-6 w-6 text-[var(--color-text-muted)] mb-2" aria-hidden="true" />
          <span className="text-xs text-[var(--color-text-secondary)] max-w-xs">{alt}</span>
        </div>
      )}

      {treatment !== 'none' && (
        <div
          aria-hidden="true"
          className={cn('pointer-events-none absolute inset-0', treatmentStyles[treatment])}
        />
      )}

      {children && <div className="relative z-10 h-full w-full">{children}</div>}
    </div>
  );
}
