import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/src/utils/cn';
import { ImageOverlay, type OverlayTreatment } from './ImageOverlay';

const baseCardSurface =
  'rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] transition-[background-color,border-color,transform] duration-[var(--duration-component)] ease-[var(--ease-standard)]';

/* 1. Corporate Information Card */
interface CorporateInfoCardProps {
  kicker: string;
  title: string;
  description: string;
  meta?: string;
  className?: string;
}

export function CorporateInfoCard({
  kicker,
  title,
  description,
  meta,
  className,
}: CorporateInfoCardProps) {
  return (
    <article
      className={cn(
        baseCardSurface,
        'flex flex-col justify-between p-8 hover:bg-[var(--color-surface-hover)] hover:border-[var(--color-border-strong)]',
        className
      )}
    >
      <div>
        <p className="type-label font-medium text-[var(--color-accent-gold)] mb-4">{kicker}</p>
        <h3 className="type-card-title font-semibold text-[var(--color-text-primary)]">{title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
          {description}
        </p>
      </div>
      {meta && (
        <p className="mt-6 pt-5 border-t border-[var(--color-border-hairline)] text-xs text-[var(--color-text-muted)]">
          {meta}
        </p>
      )}
    </article>
  );
}

/* 2. Business Vertical Card */
interface BusinessVerticalCardProps {
  name: string;
  domain: string;
  description: string;
  audience: string;
  model: string;
  accent?: 'cyan' | 'gold' | 'amber';
  onOpen?: () => void;
  className?: string;
}

const verticalAccentText = {
  cyan: 'text-[var(--color-accent-cyan)]',
  gold: 'text-[var(--color-accent-gold)]',
  amber: 'text-[var(--color-accent-amber)]',
};

const verticalAccentHover = {
  cyan: 'hover:border-[var(--color-accent-cyan-border)]',
  gold: 'hover:border-[var(--color-accent-gold-border)]',
  amber: 'hover:border-[var(--color-accent-amber-border)]',
};

export function BusinessVerticalCard({
  name,
  domain,
  description,
  audience,
  model,
  accent = 'cyan',
  onOpen,
  className,
}: BusinessVerticalCardProps) {
  return (
    <article
      className={cn(
        baseCardSurface,
        'group flex flex-col justify-between p-8 hover:bg-[var(--color-surface-hover)]',
        verticalAccentHover[accent],
        className
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className={cn('type-label font-medium', verticalAccentText[accent])}>{domain}</p>
            <h3 className="mt-2 type-card-title font-semibold text-[var(--color-text-primary)]">
              {name}
            </h3>
          </div>
          {onOpen && (
            <button
              type="button"
              onClick={onOpen}
              aria-label={`Explore ${name} route foundation`}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] transition-colors duration-[var(--duration-micro)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)] cursor-pointer"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-[var(--duration-micro)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          )}
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
          {description}
        </p>
      </div>

      <div className="mt-6 pt-5 border-t border-[var(--color-border-hairline)] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--color-text-muted)]">
        <span>{audience}</span>
        <span aria-hidden="true">·</span>
        <span>{model}</span>
      </div>
    </article>
  );
}

/* 3. Technology Card */
interface TechnologyCardProps {
  title: string;
  discipline: string;
  description: string;
  imageSrc?: string;
  imageAlt: string;
  specLine: string;
  className?: string;
}

export function TechnologyCard({
  title,
  discipline,
  description,
  imageSrc,
  imageAlt,
  specLine,
  className,
}: TechnologyCardProps) {
  return (
    <article
      className={cn(
        baseCardSurface,
        'group overflow-hidden hover:bg-[var(--color-surface-hover)] hover:border-[var(--color-accent-cyan-border)]',
        className
      )}
    >
      <div className="overflow-hidden border-b border-[var(--color-border-hairline)]">
        <ImageOverlay
          src={imageSrc}
          alt={imageAlt}
          aspectRatio="4/3"
          treatment="subtle-vignette"
          zoomOnHover
          className="rounded-none border-0"
        />
      </div>
      <div className="p-6 md:p-8">
        <p className="type-label font-medium text-[var(--color-accent-cyan)]">{discipline}</p>
        <h3 className="mt-2 type-card-title font-semibold text-[var(--color-text-primary)]">
          {title}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
          {description}
        </p>
        <p className="mt-5 font-mono text-xs text-[var(--color-text-muted)]">{specLine}</p>
      </div>
    </article>
  );
}

/* 4. Image-Based Content Card */
interface ImageContentCardProps {
  title: string;
  kicker: string;
  caption: string;
  imageSrc?: string;
  imageAlt: string;
  treatment?: OverlayTreatment;
  aspectRatio?: '16/9' | '4/3';
  footer?: ReactNode;
  className?: string;
}

export function ImageContentCard({
  title,
  kicker,
  caption,
  imageSrc,
  imageAlt,
  treatment = 'cinematic-bottom',
  aspectRatio = '16/9',
  footer,
  className,
}: ImageContentCardProps) {
  return (
    <article className={cn('group relative overflow-hidden rounded-[var(--radius-md)]', className)}>
      <ImageOverlay
        src={imageSrc}
        alt={imageAlt}
        aspectRatio={aspectRatio}
        treatment={treatment}
        zoomOnHover
      >
        <div className="flex h-full flex-col justify-end p-6 md:p-8">
          <p className="type-label font-medium text-[var(--color-accent-amber)]">{kicker}</p>
          <h3 className="mt-2 type-card-title font-semibold text-[var(--color-text-primary)]">
            {title}
          </h3>
          <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[var(--color-text-secondary)]">
            {caption}
          </p>
          {footer && <div className="mt-4">{footer}</div>}
        </div>
      </ImageOverlay>
    </article>
  );
}

/* 5. Project Showcase Card */
interface ProjectShowcaseCardProps {
  title: string;
  domain: string;
  summary: string;
  imageSrc?: string;
  imageAlt: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function ProjectShowcaseCard({
  title,
  domain,
  summary,
  imageSrc,
  imageAlt,
  actionLabel = 'Inspect Pattern',
  onAction,
  className,
}: ProjectShowcaseCardProps) {
  return (
    <article
      className={cn(
        baseCardSurface,
        'group grid grid-cols-1 overflow-hidden md:grid-cols-12 hover:bg-[var(--color-surface-hover)] hover:border-[var(--color-border-strong)]',
        className
      )}
    >
      <div className="md:col-span-6 overflow-hidden border-b md:border-b-0 md:border-r border-[var(--color-border-hairline)]">
        <ImageOverlay
          src={imageSrc}
          alt={imageAlt}
          aspectRatio="4/3"
          treatment="subtle-vignette"
          zoomOnHover
          className="h-full rounded-none border-0"
        />
      </div>
      <div className="md:col-span-6 flex flex-col justify-between p-6 md:p-8">
        <div>
          <p className="type-label font-medium text-[var(--color-accent-gold)]">{domain}</p>
          <h3 className="mt-2 type-card-title font-semibold text-[var(--color-text-primary)]">
            {title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
            {summary}
          </p>
        </div>
        {onAction && (
          <div className="mt-6">
            <button
              type="button"
              onClick={onAction}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent-cyan)] transition-colors hover:text-[var(--color-accent-cyan-hover)] cursor-pointer whitespace-nowrap"
            >
              <span>{actionLabel}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-[var(--duration-micro)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
