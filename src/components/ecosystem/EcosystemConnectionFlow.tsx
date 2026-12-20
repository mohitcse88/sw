import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { BrandEmblem, Container, SectionHeading } from '@/src/components/ui';
import { CONNECTION_PATHWAYS } from '@/src/constants/ecosystem';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { cn } from '@/src/utils/cn';

const accentLine = {
  cyan: 'border-[#7AD8F3]/40 text-[#7AD8F3]',
  gold: 'border-[#D4AF67]/40 text-[#D4AF67]',
  blue: 'border-[#79B1DC]/40 text-[#79B1DC]',
};

const accentBg = {
  cyan: 'bg-[#7AD8F3]/12 border-[#7AD8F3]/35 text-[#7AD8F3]',
  gold: 'bg-[#D4AF67]/12 border-[#D4AF67]/35 text-[#D4AF67]',
  blue: 'bg-[#79B1DC]/12 border-[#79B1DC]/35 text-[#79B1DC]',
};

/**
 * Section 7 — How the Three Businesses Connect
 * Visualizes Education, Innovation, and Employment as complementary pathways
 * anchored to Swarnim Inotecs—not compulsory sequential steps.
 */
export function EcosystemConnectionFlow() {
  const { navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();

  return (
    <section
      aria-label="How the three businesses connect"
      className="border-t border-[var(--color-border-subtle)] bg-[#0B1421] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker="Connected Pathways"
            title="From learning technology to creating opportunities."
            description="Each business serves complementary goals within Swarnim Inotecs. Visitors may engage with any single pathway directly—these are supportive tracks, not mandatory sequential steps."
            accent="cyan"
          />
        </Reveal>

        {/* Parent Hub Anchor */}
        <div className="mt-12 flex items-center gap-4 rounded-[var(--radius-md)] border border-[#D4AF67]/40 bg-[#070B12] px-6 py-4">
          <BrandEmblem size={28} />
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="text-sm font-semibold text-[var(--color-text-primary)]">
              Swarnim Inotecs
            </p>
            <span className="text-xs text-[var(--color-text-muted)]">
              Parent company connecting three independent yet complementary pillars
            </span>
          </div>
        </div>

        {/* Three Complementary Pathway Rows */}
        <div className="mt-6 space-y-5">
          {CONNECTION_PATHWAYS.map((pathway, pIdx) => (
            <motion.article
              key={pathway.id}
              initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={MOTION_VIEWPORT}
              transition={{
                duration: prefersReduced ? 0.01 : 0.45,
                delay: prefersReduced ? 0 : pIdx * 0.08,
                ease: MOTION_EASING.smooth,
              }}
              className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#070B12]/80 p-6 md:p-7"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className={cn('text-xs font-semibold uppercase tracking-[0.1em]', accentLine[pathway.accent].split(' ')[1])}>
                    {pathway.label} · {pathway.business}
                  </p>
                  <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                    {pathway.description}
                  </p>
                </div>

                <a
                  href={pathway.route}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(pathway.route);
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[var(--color-text-primary)] hover:text-[#7AD8F3] whitespace-nowrap"
                >
                  <span>Visit {pathway.business}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <ol className="mt-6 flex flex-col gap-2.5 lg:flex-row lg:items-center lg:gap-0">
                {pathway.steps.map((step, sIdx) => {
                  const isLast = sIdx === pathway.steps.length - 1;
                  return (
                    <li
                      key={step}
                      className="flex flex-1 items-center gap-2 lg:gap-0"
                    >
                      <span
                        className={cn(
                          'flex w-full items-center justify-center rounded-[var(--radius-xs)] border px-3.5 py-2.5 text-center text-xs font-medium leading-snug',
                          isLast
                            ? accentBg[pathway.accent]
                            : 'border-[var(--color-border-subtle)] bg-[#0B1421] text-[var(--color-text-primary)]'
                        )}
                      >
                        {step}
                      </span>
                      {!isLast && (
                        <ArrowRight
                          aria-hidden="true"
                          className={cn(
                            'mx-2 hidden h-3.5 w-3.5 shrink-0 lg:block',
                            accentLine[pathway.accent].split(' ')[1]
                          )}
                        />
                      )}
                    </li>
                  );
                })}
              </ol>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
