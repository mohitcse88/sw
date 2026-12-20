import { motion } from 'framer-motion';
import { useState } from 'react';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, SectionHeading } from '@/src/components/ui';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { cn } from '@/src/utils/cn';

const AI_STAGES = [
  {
    id: 'input',
    label: 'Input Information',
    detail: 'Structured data, images, audio, or sensor readings prepared for evaluation.',
    x: 110,
  },
  {
    id: 'processing',
    label: 'Processing',
    detail: 'Layered mathematical transformations organize features and extract relevant signals.',
    x: 370,
  },
  {
    id: 'recognition',
    label: 'Pattern Recognition',
    detail: 'Models compare learned representations against incoming context to identify relationships.',
    x: 630,
  },
  {
    id: 'output',
    label: 'Output',
    detail: 'Predictions, classifications, or structured recommendations supporting human workflows.',
    x: 890,
  },
] as const;

const AI_FOCUS_AREAS = [
  'Foundational AI concepts',
  'Machine learning',
  'Computer vision',
  'Data-driven applications',
  'Intelligent automation',
  'Human-AI interaction',
] as const;

const NODE_YS = [120, 200, 280] as const;

/**
 * Section 6 — Interactive conceptual AI neural information-flow visualization.
 * Explicitly communicates conceptual relationships without proprietary model or benchmark claims.
 */
export function AIVisualization() {
  const [activeStageId, setActiveStageId] = useState<string>(AI_STAGES[0].id);
  const prefersReduced = useReducedMotionPref();

  const activeStage = AI_STAGES.find((s) => s.id === activeStageId) ?? AI_STAGES[0];

  return (
    <section
      id="domain-ai"
      aria-label="Artificial Intelligence"
      className="relative scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              kicker="ARTIFICIAL INTELLIGENCE"
              title="Exploring intelligent systems."
              description="Artificial intelligence and machine learning help software recognize patterns, process complex information, and support thoughtful human applications."
              accent="cyan"
            />

            <ul className="mt-7 grid grid-cols-1 gap-2.5 border-t border-[var(--color-border-subtle)] pt-6 sm:grid-cols-2">
              {AI_FOCUS_AREAS.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2.5 text-sm text-[var(--color-text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent-cyan)]"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs leading-relaxed text-[var(--color-text-muted)]">
              Conceptual educational diagram only. Swarnim Inotecs does not claim proprietary AI research, custom foundation models, or benchmark performance metrics here.
            </p>
          </Reveal>

          {/* Interactive Neural Flow SVG Diagram */}
          <Reveal delay={0.1} className="lg:col-span-7 flex flex-col gap-5">
            <div className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-4 sm:p-6">
              <svg
                viewBox="0 0 1000 380"
                className="w-full h-auto"
                role="img"
                aria-label="Conceptual AI pipeline connecting Input Information, Processing, Pattern Recognition, and Output"
                fill="none"
              >
                {/* Edges connecting layers */}
                {AI_STAGES.slice(0, -1).map((stage, sIdx) => {
                  const next = AI_STAGES[sIdx + 1];
                  return NODE_YS.map((y1, i) =>
                    NODE_YS.map((y2, j) => {
                      const highlighted =
                        activeStageId === stage.id || activeStageId === next.id;
                      return (
                        <motion.line
                          key={`${stage.id}-${i}-${j}`}
                          x1={stage.x}
                          y1={y1}
                          x2={next.x}
                          y2={y2}
                          stroke={highlighted ? '#7AD8F3' : 'rgba(121, 177, 220, 0.22)'}
                          strokeWidth={highlighted ? 1.35 : 0.9}
                          strokeOpacity={highlighted ? 0.55 : 0.35}
                          initial={prefersReduced ? false : { pathLength: 0 }}
                          whileInView={{ pathLength: 1 }}
                          viewport={MOTION_VIEWPORT}
                          transition={{
                            duration: 0.7,
                            delay: prefersReduced ? 0 : sIdx * 0.12 + (i + j) * 0.02,
                            ease: MOTION_EASING.smooth,
                          }}
                        />
                      );
                    })
                  );
                })}

                {/* Nodes per column */}
                {AI_STAGES.map((stage) => {
                  const isActive = stage.id === activeStageId;
                  return (
                    <g key={stage.id}>
                      {NODE_YS.map((cy) => (
                        <circle
                          key={`${stage.id}-${cy}`}
                          cx={stage.x}
                          cy={cy}
                          r={isActive ? 11 : 8}
                          fill={isActive ? '#7AD8F3' : '#102333'}
                          stroke={isActive ? '#F5F7FA' : '#79B1DC'}
                          strokeWidth={isActive ? 2 : 1.25}
                        />
                      ))}
                      <text
                        x={stage.x}
                        y={346}
                        textAnchor="middle"
                        fill={isActive ? '#F5F7FA' : '#A9B7C9'}
                        fontSize="14"
                        fontWeight={isActive ? '600' : '400'}
                        fontFamily="Manrope, sans-serif"
                      >
                        {stage.label}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Stage Selector Buttons */}
              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[var(--color-border-subtle)] pt-4 sm:grid-cols-4">
                {AI_STAGES.map((stage, idx) => {
                  const isActive = stage.id === activeStageId;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveStageId(stage.id)}
                      className={cn(
                        'cursor-pointer rounded-[var(--radius-xs)] border px-3 py-2 text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]',
                        isActive
                          ? 'border-[var(--color-accent-cyan)] bg-[var(--color-accent-cyan)]/14 text-[var(--color-text-primary)]'
                          : 'border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                      )}
                    >
                      <span className="font-mono text-[10px] text-[var(--color-accent-cyan)]">
                        0{idx + 1}
                      </span>{' '}
                      <span>{stage.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              aria-live="polite"
              className="rounded-[var(--radius-sm)] border border-[var(--color-accent-cyan)]/28 bg-[var(--color-bg-dark-navy)]/80 px-5 py-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-cyan)]">
                {activeStage.label}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {activeStage.detail}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
