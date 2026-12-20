import { ArrowRight, Briefcase } from 'lucide-react';
import { useMemo, useState } from 'react';
import { JobOpportunityCard } from './JobOpportunityCard';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { PUBLISHED_JOB_OPENINGS } from '@/src/constants/careers';
import { useAppRouter } from '@/src/context/RouterContext';

export function JobOpportunityList() {
  const { navigate } = useAppRouter();
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  const departments = useMemo(
    () => Array.from(new Set(PUBLISHED_JOB_OPENINGS.map((j) => j.department))),
    []
  );
  const locations = useMemo(
    () => Array.from(new Set(PUBLISHED_JOB_OPENINGS.map((j) => j.location))),
    []
  );
  const employmentTypes = useMemo(
    () => Array.from(new Set(PUBLISHED_JOB_OPENINGS.map((j) => j.employmentType))),
    []
  );

  const filteredOpenings = useMemo(
    () =>
      PUBLISHED_JOB_OPENINGS.filter((job) => {
        const matchDept = departmentFilter === 'All' || job.department === departmentFilter;
        const matchLoc = locationFilter === 'All' || job.location === locationFilter;
        const matchType = typeFilter === 'All' || job.employmentType === typeFilter;
        return matchDept && matchLoc && matchType;
      }),
    [departmentFilter, locationFilter, typeFilter]
  );

  const hasVerifiedOpenings = PUBLISHED_JOB_OPENINGS.length > 0;

  return (
    <section
      id="career-opportunities"
      aria-labelledby="career-opportunities-heading"
      className="scroll-mt-20 border-t border-[var(--color-border-subtle)] bg-[#050912] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
            Open Positions
          </p>
          <h2
            id="career-opportunities-heading"
            className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-balance text-[var(--color-text-primary)] sm:text-4xl"
          >
            Explore available roles.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
            Verified internal roles at Swarnim Inotecs are published here directly. We do not list
            unconfirmed vacancies or simulated application forms.
          </p>
        </Reveal>

        {hasVerifiedOpenings ? (
          <>
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {departments.length > 1 && (
                <select
                  aria-label="Filter by department"
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  className="h-11 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[#080E1A] px-3.5 text-sm text-[var(--color-text-primary)]"
                >
                  <option value="All">All Departments</option>
                  {departments.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              )}
              {locations.length > 1 && (
                <select
                  aria-label="Filter by location"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="h-11 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[#080E1A] px-3.5 text-sm text-[var(--color-text-primary)]"
                >
                  <option value="All">All Locations</option>
                  {locations.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              )}
              {employmentTypes.length > 1 && (
                <select
                  aria-label="Filter by employment type"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="h-11 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[#080E1A] px-3.5 text-sm text-[var(--color-text-primary)]"
                >
                  <option value="All">All Employment Types</option>
                  {employmentTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className="mt-8 space-y-4">
              {filteredOpenings.map((opening) => (
                <JobOpportunityCard key={opening.id} opening={opening} />
              ))}
            </div>
          </>
        ) : (
          <Reveal delay={0.08} className="mt-10">
            <div className="rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[#080E1A] px-6 py-14 text-center sm:px-10">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[#050912] text-[var(--color-accent-cyan)]">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-[var(--color-text-primary)]">
                No current openings have been published.
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--color-text-secondary)]">
                There are currently no confirmed vacancies open for direct application. Professionals
                interested in future opportunities across software, AI, robotics, electronics,
                education, or operations may use our general career inquiry pathway.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  onClick={() => navigate('/contact?inquiry=careers')}
                >
                  General Career Inquiry
                </Button>
              </div>
              <p className="mx-auto mt-6 max-w-lg text-xs text-[var(--color-text-muted)]">
                Notice: No CV upload storage or automated recruitment backend is connected on this
                site. Please do not submit identity documents or confidential personal records.
              </p>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
