import { AnimatePresence, motion } from 'framer-motion';
import { FolderSearch } from 'lucide-react';
import { useMemo } from 'react';
import { ProjectCard } from './ProjectCard';
import { ProjectFilters } from './ProjectFilters';
import { MOTION_DURATION, MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import {
  ILLUSTRATIVE_DISCLAIMER,
  PROJECTS_DATA,
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
} from '@/src/constants/projects';
import { useAppRouter } from '@/src/context/RouterContext';
import type { ProjectCategory, ProjectStatus } from '@/src/types/projects';

function parseCategory(raw: string | null): ProjectCategory {
  if (!raw) return 'All Projects';
  return (PROJECT_CATEGORIES as readonly string[]).includes(raw)
    ? (raw as ProjectCategory)
    : 'All Projects';
}

function parseStatus(raw: string | null): 'All Statuses' | ProjectStatus {
  if (!raw) return 'All Statuses';
  return (PROJECT_STATUSES as readonly string[]).includes(raw)
    ? (raw as 'All Statuses' | ProjectStatus)
    : 'All Statuses';
}

export function ProjectGallery() {
  const { queryParams, location, navigate } = useAppRouter();

  const selectedCategory = parseCategory(queryParams.get('category'));
  const selectedStatus = parseStatus(queryParams.get('status'));
  const searchQuery = queryParams.get('q') ?? '';

  const updateFilters = (next: {
    category?: ProjectCategory;
    status?: 'All Statuses' | ProjectStatus;
    q?: string;
  }) => {
    const params = new URLSearchParams();
    const cat = next.category ?? selectedCategory;
    const stat = next.status ?? selectedStatus;
    const q = next.q ?? searchQuery;

    if (cat !== 'All Projects') params.set('category', cat);
    if (stat !== 'All Statuses') params.set('status', stat);
    if (q.trim()) params.set('q', q);

    const qs = params.toString();
    navigate(qs ? `/projects?${qs}#project-gallery` : '/projects#project-gallery', {
      replace: true,
    });
  };

  const handleClearFilters = () => {
    navigate('/projects#project-gallery', { replace: true });
  };

  const filteredProjects = useMemo(() => {
    const needle = searchQuery.trim().toLowerCase();
    return PROJECTS_DATA.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All Projects' || project.category === selectedCategory;
      const matchesStatus =
        selectedStatus === 'All Statuses' || project.status === selectedStatus;
      const matchesQuery =
        needle.length === 0 ||
        project.title.toLowerCase().includes(needle) ||
        project.shortDescription.toLowerCase().includes(needle) ||
        project.category.toLowerCase().includes(needle) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(needle));
      return matchesCategory && matchesStatus && matchesQuery;
    });
  }, [selectedCategory, selectedStatus, searchQuery]);

  const handleOpenProject = (slug: string) => {
    // Preserve current filter query string so Back to Projects restores exact state
    const currentSearch = location.search;
    if (currentSearch) {
      const params = new URLSearchParams();
      params.set('from', currentSearch.slice(1));
      navigate(`/projects/${slug}?${params.toString()}`);
    } else {
      navigate(`/projects/${slug}`);
    }
  };

  return (
    <section
      id="project-gallery"
      aria-labelledby="project-gallery-heading"
      className="scroll-mt-24 border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[var(--color-accent-cyan)] uppercase">
              Concept Portfolio
            </p>
            <h2
              id="project-gallery-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-4xl"
            >
              Explore illustrative engineering creations.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
              Filter by technology domain, stage label, or keyword to inspect how software and
              hardware ideas fit together.
            </p>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[var(--color-text-muted)]">
            {ILLUSTRATIVE_DISCLAIMER}
          </p>
        </Reveal>

        <div className="mt-10">
          <ProjectFilters
            selectedCategory={selectedCategory}
            selectedStatus={selectedStatus}
            searchQuery={searchQuery}
            resultCount={filteredProjects.length}
            totalCount={PROJECTS_DATA.length}
            onCategoryChange={(category) => updateFilters({ category })}
            onStatusChange={(status) => updateFilters({ status })}
            onSearchChange={(q) => updateFilters({ q })}
            onClearFilters={handleClearFilters}
          />
        </div>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {filteredProjects.length > 0 ? (
              <motion.div
                key={`${selectedCategory}-${selectedStatus}-${searchQuery}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: MOTION_DURATION.component, ease: MOTION_EASING.standard }}
                className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onOpen={handleOpenProject}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: MOTION_DURATION.component, ease: MOTION_EASING.standard }}
                role="status"
                className="flex flex-col items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] px-6 py-16 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-bg-deep-space)] text-[var(--color-accent-cyan)]">
                  <FolderSearch className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-[var(--color-text-primary)]">
                  No matching projects found
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  No illustrative concepts currently match your selected category, stage label, or
                  search term. Some categories—such as Automation or Engineering Concepts—are
                  reserved for future documented creations.
                </p>
                <Button
                  variant="secondary"
                  size="md"
                  className="mt-6"
                  onClick={handleClearFilters}
                >
                  Show All Projects
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
