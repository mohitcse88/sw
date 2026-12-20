import { useState } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, SectionHeading } from '@/src/components/ui';
import { INNOVATION_ASSETS, ROBOTICS_HOTSPOTS } from '@/src/constants/innovation';
import { cn } from '@/src/utils/cn';

/**
 * Section 7 — Robotics Engineering interactive annotated study.
 * Prepares clean container architecture (data-scene-ready) for Phase 11 3D humanoid assets.
 */
export function RoboticsShowcase() {
  const [selectedId, setSelectedId] = useState<string>(ROBOTICS_HOTSPOTS[0].id);

  const active =
    ROBOTICS_HOTSPOTS.find((h) => h.id === selectedId) ?? ROBOTICS_HOTSPOTS[0];

  return (
    <section
      id="domain-robotics"
      aria-label="Robotics Engineering"
      className="relative scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Interactive Annotated Humanoid Study */}
          <Reveal className="lg:col-span-7">
            <div
              data-scene-ready="phase-11"
              data-scene-id="humanoid-robotics-study"
              className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[#06090F]"
            >
              <img
                src={INNOVATION_ASSETS.humanoidRobotics}
                alt={INNOVATION_ASSETS.humanoidRoboticsAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover"
              />

              {ROBOTICS_HOTSPOTS.map((spot, idx) => {
                const isActive = spot.id === selectedId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedId(spot.id)}
                    onFocus={() => setSelectedId(spot.id)}
                    aria-label={`Inspect ${spot.label}`}
                    aria-pressed={isActive}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    className={cn(
                      'absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border font-mono text-[11px] font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]',
                      isActive
                        ? 'z-20 border-white bg-[var(--color-accent-cyan)] text-[#070B12]'
                        : 'z-10 border-[var(--color-accent-cyan)]/75 bg-[#070B12]/80 text-[var(--color-text-primary)] hover:border-white'
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <p className="mt-3 text-xs text-[var(--color-text-muted)]">
              Illustrative conceptual study—not a manufactured Swarnim Inotecs product. Interactive 3D studio container prepared for Phase 11.
            </p>
          </Reveal>

          {/* Editorial Description + Active Component Readout */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <SectionHeading
              kicker="ROBOTICS"
              title="Giving intelligence a physical form."
              description="Robotics integrates mechanical structure, sensing, actuation, embedded control, power routing, and software logic into coordinated physical machines."
              accent="cyan"
            />

            <div
              aria-live="polite"
              className="mt-8 rounded-[var(--radius-md)] border border-[var(--color-accent-cyan)]/35 bg-[var(--color-bg-deep-space)] p-6"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-cyan)]">
                {active.category}
              </p>
              <h3 className="mt-2 text-lg font-medium text-[var(--color-text-primary)]">
                {active.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {active.detail}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-x-4 border-t border-[var(--color-border-subtle)] pt-3">
              {ROBOTICS_HOTSPOTS.map((spot, idx) => {
                const isActive = spot.id === selectedId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedId(spot.id)}
                    className={cn(
                      'flex cursor-pointer items-center gap-2.5 border-b border-[var(--color-border-subtle)] py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]',
                      isActive
                        ? 'font-medium text-[var(--color-accent-cyan)]'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                    )}
                  >
                    <span className="font-mono text-xs tabular-nums">0{idx + 1}</span>
                    <span>{spot.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
