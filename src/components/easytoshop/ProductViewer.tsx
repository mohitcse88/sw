import { motion } from 'framer-motion';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import { useState } from 'react';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, SectionHeading } from '@/src/components/ui';
import {
  EASYTOSHOP_ASSETS,
  ROVER_INSPECTION_HOTSPOTS,
} from '@/src/constants/easytoshop';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { cn } from '@/src/utils/cn';

/**
 * Section 6 — High-resolution interactive product inspection viewer.
 * Provides working hotspot inspection, real zoom focus on the selected subsystem, and reset view—
 * intentionally avoiding nonfunctional/simulated 3D rotation sliders until real WebGL assets arrive in Phase 11.
 */
export function ProductViewer() {
  const [selectedId, setSelectedId] = useState<string>(ROVER_INSPECTION_HOTSPOTS[0].id);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const prefersReduced = useReducedMotionPref();

  const activeHotspot =
    ROVER_INSPECTION_HOTSPOTS.find((spot) => spot.id === selectedId) ??
    ROVER_INSPECTION_HOTSPOTS[0];

  const handleReset = () => {
    setIsZoomed(false);
    setSelectedId(ROVER_INSPECTION_HOTSPOTS[0].id);
  };

  return (
    <section
      aria-label="Interactive Product Inspection"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              kicker="COMPONENT INSPECTION"
              title="Explore innovation from every angle."
              description="Inspect subsystem concepts on an illustrative autonomous educational rover. Select any marker or zoom into the active assembly to review its intended engineering role."
              accent="gold"
            />
          </Reveal>

          <div className="flex shrink-0 items-center gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={
                isZoomed ? (
                  <ZoomOut className="h-3.5 w-3.5" />
                ) : (
                  <ZoomIn className="h-3.5 w-3.5" />
                )
              }
              onClick={() => setIsZoomed((prev) => !prev)}
            >
              {isZoomed ? 'Full View' : 'Inspect Close-Up'}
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
          {/* High-Resolution Studio Image Inspection Stage */}
          <Reveal className="lg:col-span-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[#06090F]">
              <motion.div
                className="relative h-full w-full will-change-transform"
                animate={{
                  scale: isZoomed ? 1.55 : 1,
                }}
                style={{
                  transformOrigin: `${activeHotspot.x}% ${activeHotspot.y}%`,
                }}
                transition={{
                  duration: prefersReduced ? 0 : 0.65,
                  ease: MOTION_EASING.smooth,
                }}
              >
                <img
                  src={EASYTOSHOP_ASSETS.roverInspection}
                  alt={EASYTOSHOP_ASSETS.roverInspectionAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />

                {/* Functional Hotspot Markers */}
                {ROVER_INSPECTION_HOTSPOTS.map((spot, idx) => {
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
                          ? 'z-20 border-[#F4CF93] bg-[var(--color-accent-gold)] text-[#070B12]'
                          : 'z-10 border-[#7AD8F3]/75 bg-[#070B12]/80 text-[var(--color-text-primary)] hover:border-[#F4CF93] hover:text-[#F4CF93]'
                      )}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </motion.div>
            </div>

            <p className="mt-3 text-xs text-[var(--color-text-muted)]">
              Studio concept inspection preview · Full real-time 3D engineering studio scheduled for a subsequent phase.
            </p>
          </Reveal>

          {/* Active Component Readout & Selector List */}
          <Reveal delay={0.1} className="lg:col-span-4 flex flex-col gap-5">
            <div
              aria-live="polite"
              className="rounded-[var(--radius-md)] border border-[#D4AF67]/35 bg-[var(--color-bg-dark-navy)] p-6"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-gold)]">
                {activeHotspot.subsystem}
              </p>
              <h3 className="mt-2 text-lg font-medium text-[var(--color-text-primary)]">
                {activeHotspot.label}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {activeHotspot.description}
              </p>
            </div>

            <div className="border-t border-[var(--color-border-subtle)]">
              {ROVER_INSPECTION_HOTSPOTS.map((spot, idx) => {
                const isActive = spot.id === selectedId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedId(spot.id)}
                    className={cn(
                      'flex w-full cursor-pointer items-center justify-between gap-4 border-b border-[var(--color-border-subtle)] py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]',
                      isActive
                        ? 'text-[var(--color-accent-gold)]'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                    )}
                  >
                    <span className="flex items-center gap-3 text-sm font-medium">
                      <span className="font-mono text-xs tabular-nums">0{idx + 1}</span>
                      <span>{spot.label}</span>
                    </span>
                    <span className="text-[11px] text-[var(--color-text-muted)]">
                      {isActive ? 'Active' : 'Inspect'}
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
