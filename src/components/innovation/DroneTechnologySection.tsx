import { motion } from 'framer-motion';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { useState } from 'react';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, SectionHeading } from '@/src/components/ui';
import { DRONE_HOTSPOTS, INNOVATION_ASSETS } from '@/src/constants/innovation';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { cn } from '@/src/utils/cn';

/**
 * Section 9 — Drone Engineering interactive conceptual studio.
 * Prepares mount metadata for Phase 11 rotation, zoom, and exploded-view 3D exploration
 * while offering genuinely functional hotspot inspection and zoom today.
 */
export function DroneTechnologySection() {
  const [selectedId, setSelectedId] = useState<string>(DRONE_HOTSPOTS[0].id);
  const [isZoomed, setIsZoomed] = useState(false);
  const prefersReduced = useReducedMotionPref();

  const active =
    DRONE_HOTSPOTS.find((h) => h.id === selectedId) ?? DRONE_HOTSPOTS[0];

  const handleReset = () => {
    setIsZoomed(false);
    setSelectedId(DRONE_HOTSPOTS[0].id);
  };

  return (
    <section
      id="domain-drones"
      aria-label="Drone Engineering"
      className="relative scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              kicker="DRONE ENGINEERING"
              title="Where engineering takes flight."
              description="Drones unite aerodynamics concepts, mechanical design, electronics, sensing, power systems, and control logic into compact educational platforms."
              accent="cyan"
            />
          </Reveal>

          <div className="flex shrink-0 items-center gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={isZoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
              onClick={() => setIsZoomed((prev) => !prev)}
            >
              {isZoomed ? 'Full Frame' : 'Zoom Component'}
            </Button>
            <Button
              variant="minimal"
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={handleReset}
            >
              Reset
            </Button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-8">
            <div
              data-scene-ready="phase-11"
              data-scene-id="drone-engineering-studio"
              className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[#06090F]"
            >
              <motion.div
                className="relative h-full w-full will-change-transform"
                animate={{ scale: isZoomed ? 1.5 : 1 }}
                style={{ transformOrigin: `${active.x}% ${active.y}%` }}
                transition={{ duration: prefersReduced ? 0 : 0.65, ease: MOTION_EASING.smooth }}
              >
                <img
                  src={INNOVATION_ASSETS.studioDrone}
                  alt={INNOVATION_ASSETS.studioDroneAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />

                {DRONE_HOTSPOTS.map((spot, idx) => {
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
              </motion.div>
            </div>

            <p className="mt-3 text-xs text-[var(--color-text-muted)]">
              Conceptual model for responsible educational engineering study—not a verified flight-ready design. Full interactive 3D exploded-view studio planned for Phase 11.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4 flex flex-col gap-5">
            <div
              aria-live="polite"
              className="rounded-[var(--radius-md)] border border-[var(--color-accent-cyan)]/30 bg-[var(--color-bg-deep-space)] p-6"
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

            <div className="border-t border-[var(--color-border-subtle)]">
              {DRONE_HOTSPOTS.map((spot, idx) => {
                const isActive = spot.id === selectedId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedId(spot.id)}
                    className={cn(
                      'flex w-full cursor-pointer items-center justify-between gap-4 border-b border-[var(--color-border-subtle)] py-3 text-left text-sm transition-colors focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]',
                      isActive
                        ? 'font-medium text-[var(--color-accent-cyan)]'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs tabular-nums">0{idx + 1}</span>
                      <span>{spot.label}</span>
                    </span>
                    <span className="text-[11px] text-[var(--color-text-muted)]">
                      {isActive ? 'Selected' : 'View'}
                    </span>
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
