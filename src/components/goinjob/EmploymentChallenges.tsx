import { motion } from 'framer-motion';
import { Briefcase, Users } from 'lucide-react';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, SectionHeading } from '@/src/components/ui';
import { EMPLOYER_CHALLENGES, JOB_SEEKER_CHALLENGES } from '@/src/constants/goinjob';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Section 3 — Two-sided employment challenges framed around Goinjob as the connecting pillar.
 */
export function EmploymentChallenges() {
  const prefersReduced = useReducedMotionPref();

  return (
    <section
      aria-label="Employment Challenges"
      className="relative overflow-hidden border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(ellipse 55% 40% at 50% 50%, rgba(121, 177, 220, 0.08), transparent 72%)',
        }}
      />

      <Container className="relative z-10">
        <Reveal>
          <SectionHeading
            kicker="THE CHALLENGE"
            title="Finding the right opportunity should be simpler."
            description="Both individuals searching for work and employers building teams face practical friction when discovery is fragmented. Goinjob focuses on bridging both perspectives with clarity."
            align="center"
            accent="cyan"
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-0">
          {/* Job Seeker Side */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)]/80 p-6 md:p-8">
              <div className="flex items-center gap-3 border-b border-[var(--color-border-subtle)] pb-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border border-[#79B1DC]/30 bg-[#79B1DC]/10 text-[#79B1DC]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#79B1DC]">
                    Job Seekers
                  </p>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    Common hurdles in exploring roles
                  </p>
                </div>
              </div>

              <ul className="mt-6 flex flex-1 flex-col divide-y divide-[var(--color-border-subtle)]">
                {JOB_SEEKER_CHALLENGES.map((item, idx) => (
                  <li key={item.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="text-sm font-medium text-[var(--color-text-primary)]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Center Goinjob Bridge Column with Animated Connector Lines */}
          <div className="relative flex flex-col items-center justify-center py-4 lg:col-span-2 lg:py-0">
            {/* Desktop horizontal SVG connectors */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 120"
              className="hidden h-28 w-full lg:block"
              fill="none"
            >
              <motion.line
                x1="0"
                y1="60"
                x2="66"
                y2="60"
                stroke="#79B1DC"
                strokeWidth="1.25"
                strokeOpacity="0.65"
                initial={prefersReduced ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.7, ease: MOTION_EASING.smooth }}
              />
              <motion.line
                x1="154"
                y1="60"
                x2="220"
                y2="60"
                stroke="#7AD8F3"
                strokeWidth="1.25"
                strokeOpacity="0.65"
                initial={prefersReduced ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.7, delay: 0.15, ease: MOTION_EASING.smooth }}
              />
              <circle cx="0" cy="60" r="3" fill="#79B1DC" />
              <circle cx="220" cy="60" r="3" fill="#7AD8F3" />
            </svg>

            {/* Mobile vertical connector */}
            <div
              aria-hidden="true"
              className="h-6 w-px bg-gradient-to-b from-[#79B1DC]/60 to-[#7AD8F3]/30 lg:hidden"
            />

            <Reveal
              delay={0.1}
              className="lg:absolute flex flex-col items-center justify-center rounded-[var(--radius-md)] border border-[#79B1DC]/40 bg-[var(--color-bg-tech-blue)] px-5 py-4 text-center"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7AD8F3]">
                Bridge
              </p>
              <p className="mt-1 text-base font-semibold tracking-[-0.01em] text-[var(--color-text-primary)]">
                Goinjob
              </p>
              <p className="mt-1 max-w-[14ch] text-[11px] leading-snug text-[var(--color-text-secondary)]">
                Direct employment connections
              </p>
            </Reveal>

            <div
              aria-hidden="true"
              className="h-6 w-px bg-gradient-to-b from-[#7AD8F3]/30 to-[#7AD8F3]/60 lg:hidden"
            />
          </div>

          {/* Employer Side */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)]/80 p-6 md:p-8">
              <div className="flex items-center gap-3 border-b border-[var(--color-border-subtle)] pb-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--color-accent-cyan)]/30 bg-[var(--color-accent-cyan)]/10 text-[var(--color-accent-cyan)]">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-cyan)]">
                    Employers
                  </p>
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    Common hurdles in finding talent
                  </p>
                </div>
              </div>

              <ul className="mt-6 flex flex-1 flex-col divide-y divide-[var(--color-border-subtle)]">
                {EMPLOYER_CHALLENGES.map((item, idx) => (
                  <li key={item.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="text-sm font-medium text-[var(--color-text-primary)]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
