import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useState } from 'react';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, SectionHeading } from '@/src/components/ui';
import { CONCEPTUAL_NETWORK_NODES } from '@/src/constants/goinjob';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { cn } from '@/src/utils/cn';

const HUB_NODE = CONCEPTUAL_NETWORK_NODES[0];
const SPOKE_NODES = CONCEPTUAL_NETWORK_NODES.slice(1);

/**
 * Section 7 — Abstract conceptual connectivity visualization illustrating local employment relationships.
 * Intentionally avoids geographic maps, office locations, or active regional coverage claims.
 */
export function LocalEmploymentNetwork() {
  const [selectedId, setSelectedId] = useState<string>(HUB_NODE.id);
  const prefersReduced = useReducedMotionPref();

  const selectedNode =
    CONCEPTUAL_NETWORK_NODES.find((node) => node.id === selectedId) ?? HUB_NODE;

  return (
    <section
      aria-label="Local Employment Network Concept"
      className="relative overflow-hidden border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 38% 55%, rgba(121, 177, 220, 0.1), transparent 72%)',
        }}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Interactive Abstract SVG Diagram */}
          <Reveal className="lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)]">
              {/* Subtle orbital reference rings */}
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 680"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
              >
                <circle
                  cx="500"
                  cy="326"
                  r="145"
                  stroke="rgba(121,177,220,0.14)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="500"
                  cy="326"
                  r="250"
                  stroke="rgba(122,216,243,0.09)"
                  strokeWidth="1"
                />

                {/* Animated relationship lines between hub and spoke nodes */}
                {SPOKE_NODES.map((node, index) => {
                  const isHighlighted = selectedId === node.id || selectedId === HUB_NODE.id;
                  return (
                    <motion.line
                      key={node.id}
                      x1={HUB_NODE.x * 10}
                      y1={HUB_NODE.y * 6.8}
                      x2={node.x * 10}
                      y2={node.y * 6.8}
                      stroke={isHighlighted ? '#79B1DC' : 'rgba(255,255,255,0.14)'}
                      strokeWidth={isHighlighted ? 1.6 : 1}
                      strokeOpacity={selectedId === node.id ? 0.95 : 0.45}
                      initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={MOTION_VIEWPORT}
                      transition={{
                        duration: 0.9,
                        delay: prefersReduced ? 0 : index * 0.08,
                        ease: MOTION_EASING.smooth,
                      }}
                    />
                  );
                })}
              </svg>

              {/* Interactive Accessible Node Buttons */}
              {CONCEPTUAL_NETWORK_NODES.map((node) => {
                const isSelected = node.id === selectedId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    onFocus={() => setSelectedId(node.id)}
                    aria-pressed={isSelected}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className={cn(
                      'group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer flex flex-col items-center gap-1.5 rounded-[var(--radius-sm)] px-2 py-1 focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]',
                      node.isHub ? 'z-20' : 'z-10'
                    )}
                  >
                    <span
                      className={cn(
                        'flex items-center justify-center rounded-full border transition-[background-color,border-color,transform] duration-[var(--duration-micro)]',
                        node.isHub
                          ? 'h-12 w-12 md:h-14 md:w-14 bg-[var(--color-bg-tech-blue)] border-[#7AD8F3]/70 text-[#7AD8F3]'
                          : isSelected
                            ? 'h-9 w-9 md:h-10 md:w-10 bg-[#79B1DC] border-[#7AD8F3] text-[var(--color-text-inverse)] scale-105'
                            : 'h-9 w-9 md:h-10 md:w-10 bg-[var(--color-bg-dark-navy)] border-[#79B1DC]/40 text-[#79B1DC] group-hover:border-[#7AD8F3]'
                      )}
                    >
                      {node.isHub ? (
                        <span className="h-2.5 w-2.5 rounded-full bg-[#7AD8F3]" />
                      ) : (
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                    <span
                      className={cn(
                        'whitespace-nowrap rounded-[var(--radius-xs)] px-2 py-0.5 text-[11px] md:text-xs font-medium transition-colors',
                        isSelected
                          ? 'bg-[var(--color-bg-dark-navy)]/95 text-[var(--color-text-primary)]'
                          : 'bg-[var(--color-bg-deep-space)]/85 text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)]'
                      )}
                    >
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-3 text-xs text-[var(--color-text-muted)]">
              Conceptual relationship diagram · Not a geographic map or active service coverage indicator.
            </p>
          </Reveal>

          {/* Editorial Description + Selected Node Panel */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <SectionHeading
              kicker="LOCAL EMPLOYMENT FOCUS"
              title="Connecting people with opportunities closer to them."
              description="Meaningful employment often starts close to home—linking capable individuals with nearby businesses, workplaces, and professional communities."
              accent="cyan"
            />

            <div
              aria-live="polite"
              className="mt-8 rounded-[var(--radius-md)] border border-[#79B1DC]/30 bg-[var(--color-bg-deep-space)]/85 p-6"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#79B1DC]">
                Selected Element
              </p>
              <h3 className="mt-2 text-lg font-medium text-[var(--color-text-primary)]">
                {selectedNode.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {selectedNode.description}
              </p>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-[var(--color-text-muted)]">
              Select any node in the diagram to review how each group participates in the employment relationship.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
