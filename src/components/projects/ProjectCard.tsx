import { ArrowUpRight, Box } from 'lucide-react';
import { TechnologyTags } from './TechnologyTags';
import type { ProjectItem } from '@/src/types/projects';

interface ProjectCardProps {
  project: ProjectItem;
  onOpen: (slug: string) => void;
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] transition-[border-color,background-color,transform] duration-[var(--duration-component)] ease-[var(--ease-standard)] hover:border-[var(--color-accent-cyan-border)] hover:bg-[var(--color-surface-elevated)]">
      <button
        type="button"
        onClick={() => onOpen(project.slug)}
        className="flex h-full flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-cyan)] focus-visible:ring-inset"
        aria-label={`View project details for ${project.title}`}
      >
        {/* Consistent media frame */}
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-[var(--color-border-subtle)] bg-[#070B12]">
          <img
            src={project.thumbnail}
            alt={project.thumbnailAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B12]/70 via-transparent to-transparent"
          />
          {project.modelId && (
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] border border-white/15 bg-[#04070D]/80 px-2.5 py-1 text-[11px] font-medium text-[var(--color-text-primary)]">
              <Box className="h-3 w-3 text-[var(--color-accent-cyan)]" aria-hidden="true" />
              3D Preview
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-6">
          <p className="text-[11px] font-medium tracking-[0.14em] text-[var(--color-accent-cyan)] uppercase">
            {project.category}
            <span aria-hidden="true" className="mx-2 text-[var(--color-text-muted)]">
              ·
            </span>
            <span className="text-[var(--color-text-muted)]">{project.status}</span>
          </p>

          <h3 className="mt-3 font-display text-xl font-semibold leading-snug tracking-tight text-[var(--color-text-primary)] transition-colors group-hover:text-white">
            {project.title}
          </h3>

          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
            {project.shortDescription}
          </p>

          <div className="mt-5 border-t border-[var(--color-border-subtle)] pt-4">
            <TechnologyTags tags={project.technologies} maxVisible={3} />

            <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--color-accent-cyan)]">
              <span>View Project</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </button>
    </article>
  );
}
