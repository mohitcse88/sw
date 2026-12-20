import { ArrowUpRight } from 'lucide-react';
import { useAppRouter } from '@/src/context/RouterContext';
import type { JobOpening } from '@/src/types/careers';

interface JobOpportunityCardProps {
  opening: JobOpening;
}

export function JobOpportunityCard({ opening }: JobOpportunityCardProps) {
  const { navigate } = useAppRouter();

  return (
    <article className="flex flex-col justify-between gap-6 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#080E1A] p-6 transition-colors hover:border-[var(--color-accent-cyan-border)] sm:flex-row sm:items-start">
      <div className="max-w-2xl">
        <p className="text-[11px] font-medium tracking-[0.14em] text-[var(--color-accent-cyan)] uppercase">
          {opening.department}
          <span aria-hidden="true" className="mx-2 text-[var(--color-text-muted)]">
            ·
          </span>
          <span className="text-[var(--color-text-muted)]">{opening.location}</span>
          <span aria-hidden="true" className="mx-2 text-[var(--color-text-muted)]">
            ·
          </span>
          <span className="text-[var(--color-text-muted)]">{opening.employmentType}</span>
        </p>
        <h3 className="mt-2.5 font-display text-xl font-semibold text-[var(--color-text-primary)]">
          {opening.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {opening.description}
        </p>
        <p className="mt-3 text-xs text-[var(--color-text-muted)]">
          Experience: {opening.experience}
          {opening.deadline ? ` · Application deadline: ${opening.deadline}` : ''}
        </p>
      </div>

      <button
        type="button"
        onClick={() => navigate(opening.applicationHref)}
        className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--color-accent-cyan)] px-5 py-2.5 text-sm font-semibold text-[var(--color-text-inverse)] transition-colors hover:bg-[var(--color-accent-cyan-hover)] cursor-pointer"
      >
        Apply
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </article>
  );
}
