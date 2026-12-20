import { RotateCcw, Search, X } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECT_STATUSES } from '@/src/constants/projects';
import type { ProjectCategory, ProjectStatus } from '@/src/types/projects';

interface ProjectFiltersProps {
  selectedCategory: ProjectCategory;
  selectedStatus: 'All Statuses' | ProjectStatus;
  searchQuery: string;
  resultCount: number;
  totalCount: number;
  onCategoryChange: (category: ProjectCategory) => void;
  onStatusChange: (status: 'All Statuses' | ProjectStatus) => void;
  onSearchChange: (query: string) => void;
  onClearFilters: () => void;
}

export function ProjectFilters({
  selectedCategory,
  selectedStatus,
  searchQuery,
  resultCount,
  totalCount,
  onCategoryChange,
  onStatusChange,
  onSearchChange,
  onClearFilters,
}: ProjectFiltersProps) {
  const hasActiveFilters =
    selectedCategory !== 'All Projects' ||
    selectedStatus !== 'All Statuses' ||
    searchQuery.trim().length > 0;

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
        {/* Search */}
        <div className="md:col-span-5">
          <label
            htmlFor="projects-search-input"
            className="mb-1.5 block text-[11px] font-medium tracking-[0.14em] text-[var(--color-text-muted)] uppercase"
          >
            Search by Title or Technology
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]"
              aria-hidden="true"
            />
            <input
              id="projects-search-input"
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="e.g. Robotics, Sensor, Computer Vision"
              className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] pl-10 pr-9 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] transition-colors focus:border-[var(--color-accent-cyan-border)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-cyan)]/25"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-[var(--radius-xs)] text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category select */}
        <div className="md:col-span-4">
          <label
            htmlFor="projects-category-select"
            className="mb-1.5 block text-[11px] font-medium tracking-[0.14em] text-[var(--color-text-muted)] uppercase"
          >
            Domain Category
          </label>
          <select
            id="projects-category-select"
            value={selectedCategory}
            onChange={(event) => onCategoryChange(event.target.value as ProjectCategory)}
            className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] px-3.5 text-sm text-[var(--color-text-primary)] transition-colors focus:border-[var(--color-accent-cyan-border)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-cyan)]/25 cursor-pointer"
          >
            {PROJECT_CATEGORIES.map((category) => (
              <option key={category} value={category} className="bg-[var(--color-bg-dark-navy)]">
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Status select */}
        <div className="md:col-span-3">
          <label
            htmlFor="projects-status-select"
            className="mb-1.5 block text-[11px] font-medium tracking-[0.14em] text-[var(--color-text-muted)] uppercase"
          >
            Stage Label
          </label>
          <select
            id="projects-status-select"
            value={selectedStatus}
            onChange={(event) =>
              onStatusChange(event.target.value as 'All Statuses' | ProjectStatus)
            }
            className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] px-3.5 text-sm text-[var(--color-text-primary)] transition-colors focus:border-[var(--color-accent-cyan-border)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-cyan)]/25 cursor-pointer"
          >
            {PROJECT_STATUSES.map((status) => (
              <option key={status} value={status} className="bg-[var(--color-bg-dark-navy)]">
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick category strip + live result summary */}
      <div className="mt-4 flex flex-col gap-3 border-t border-[var(--color-border-subtle)] pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {PROJECT_CATEGORIES.slice(0, 7).map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onCategoryChange(category)}
                className={`whitespace-nowrap shrink-0 rounded-[var(--radius-xs)] border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--color-accent-cyan-border)] bg-[var(--color-accent-cyan-muted)] text-[var(--color-accent-cyan)]'
                    : 'border-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)]'
                }`}
              >
                {category === 'All Projects' ? 'All' : category === 'AI & Machine Learning' ? 'AI & ML' : category === 'Software Development' ? 'Software' : category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <p className="text-xs text-[var(--color-text-muted)] tabular-nums" aria-live="polite">
            Showing <span className="font-semibold text-[var(--color-text-primary)]">{resultCount}</span> of{' '}
            <span>{totalCount}</span> concepts
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-medium text-[var(--color-accent-cyan)] transition-opacity hover:opacity-80 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
