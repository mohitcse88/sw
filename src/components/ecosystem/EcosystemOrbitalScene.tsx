import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { BrandEmblem } from '@/src/components/ui';
import type {
  EcosystemBusinessId,
  EcosystemBusinessProfile,
} from '@/src/constants/ecosystem';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { BusinessNode } from './BusinessNode';

interface EcosystemOrbitalSceneProps {
  businesses: EcosystemBusinessProfile[];
  selectedId: EcosystemBusinessId;
  onSelect: (id: EcosystemBusinessId) => void;
}

const NODE_LAYOUT: Record<
  EcosystemBusinessId,
  {
    position: string;
    x2: number;
    y2: number;
    labelX: number;
    labelY: number;
    relationshipLabel: string;
  }
> = {
  academy: {
    position: 'left-1/2 top-[6%] -translate-x-1/2',
    x2: 290,
    y2: 88,
    labelX: 300,
    labelY: 162,
    relationshipLabel: 'Learning',
  },
  goinjob: {
    position: 'left-[4%] bottom-[10%]',
    x2: 112,
    y2: 392,
    labelX: 170,
    labelY: 320,
    relationshipLabel: 'Careers',
  },
  easytoshop: {
    position: 'right-[4%] bottom-[10%]',
    x2: 468,
    y2: 392,
    labelX: 410,
    labelY: 320,
    relationshipLabel: 'Products',
  },
};

/**
 * Interactive orbital ecosystem visualization using GPU-composited 3D perspective CSS & SVG.
 * Provides crisp accessibility, instant loading, zero WebGL failures, gentle pointer tilt,
 * offscreen/hidden-tab animation pausing, and a clean mobile fallback selector.
 */
export function EcosystemOrbitalScene({
  businesses,
  selectedId,
  onSelect,
}: EcosystemOrbitalSceneProps) {
  const prefersReduced = useReducedMotionPref();
  const stageRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 75, damping: 24 });
  const springY = useSpring(rawY, { stiffness: 75, damping: 24 });

  const rotateY = useTransform(springX, [-1, 1], [-4.5, 4.5]);
  const rotateX = useTransform(springY, [-1, 1], [4.5, -4.5]);

  const pauseAmbient = prefersReduced || !inView || tabHidden;

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.visibilityState === 'hidden');
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || event.pointerType === 'touch' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(Math.max(-1, Math.min(1, nx)));
    rawY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div ref={stageRef} className="w-full">
      {/* Desktop / Tablet 3D-Perspective Orbital System */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative mx-auto hidden aspect-[580/510] w-full max-w-[580px] sm:block"
        style={{ perspective: '1100px' }}
      >
        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }
          }
          className="relative h-full w-full"
        >
          {/* Ambient radial core illumination */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 52%, rgba(122,216,243,0.12) 0%, rgba(212,175,103,0.05) 38%, transparent 68%)',
            }}
          />

          {/* Tilted Decorative 3D Orbital Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[52%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
            style={{ transform: 'translate(-50%, -50%) rotateX(62deg) rotateZ(-12deg)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[52%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#7AD8F3]/18"
            style={{ transform: 'translate(-50%, -50%) rotateX(66deg) rotateZ(18deg)' }}
          />

          {/* SVG Orbital Tracks & Illuminated Active Connection */}
          <svg
            viewBox="0 0 580 510"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Outer Reference Ring */}
            <circle
              cx="290"
              cy="264"
              r="192"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
              strokeDasharray="3 7"
            />
            <circle
              cx="290"
              cy="264"
              r="128"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />

            {/* Slow Orbital Satellite Markers */}
            {!pauseAmbient && (
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
                style={{ originX: '290px', originY: '264px' }}
              >
                <circle cx="482" cy="264" r="2.5" fill="rgba(122,216,243,0.75)" />
                <circle cx="98" cy="264" r="2.2" fill="rgba(212,175,103,0.7)" />
              </motion.g>
            )}

            {/* Dynamic Connection Lines */}
            {businesses.map((business) => {
              const layout = NODE_LAYOUT[business.id];
              const isSelected = business.id === selectedId;
              return (
                <g key={business.id}>
                  <line
                    x1="290"
                    y1="264"
                    x2={layout.x2}
                    y2={layout.y2}
                    stroke={isSelected ? business.accentHex : 'rgba(255,255,255,0.16)'}
                    strokeWidth={isSelected ? 2 : 1}
                    strokeOpacity={isSelected ? 0.9 : 0.45}
                  />
                  {isSelected && !pauseAmbient && (
                    <>
                      <motion.circle
                        r="3.5"
                        fill={business.accentHex}
                        animate={{
                          cx: [290, layout.x2],
                          cy: [264, layout.y2],
                          opacity: [0.15, 1, 0.15],
                        }}
                        transition={{
                          duration: 2.1,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                      <motion.circle
                        r="2.5"
                        fill="#F5F7FA"
                        animate={{
                          cx: [layout.x2, 290],
                          cy: [layout.y2, 264],
                          opacity: [0.1, 0.85, 0.1],
                        }}
                        transition={{
                          duration: 2.6,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: 0.7,
                        }}
                      />
                    </>
                  )}
                  <text
                    x={layout.labelX}
                    y={layout.labelY}
                    textAnchor="middle"
                    fill={isSelected ? business.accentHex : 'rgba(169,183,201,0.45)'}
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {layout.relationshipLabel}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Central Swarnim Inotecs Metallic Hub */}
          <div
            className="pointer-events-none absolute left-1/2 top-[51.7%] z-10 flex h-[138px] w-[138px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#D4AF67]/55 text-center shadow-[0_24px_60px_-14px_rgba(0,0,0,0.9),inset_0_1px_18px_rgba(122,216,243,0.16)]"
            style={{
              background:
                'radial-gradient(circle at 32% 28%, #172B3D 0%, #0B1421 58%, #070B12 100%)',
            }}
          >
            <BrandEmblem size={34} />
            <span className="mt-2 text-[11.5px] font-semibold tracking-[0.08em] uppercase text-[var(--color-text-primary)] leading-tight">
              Swarnim
              <br />
              <span className="text-[var(--color-accent-gold)]">Inotecs</span>
            </span>
          </div>

          {/* Clickable Stationary Business Nodes */}
          {businesses.map((business) => (
            <BusinessNode
              key={business.id}
              business={business}
              selected={business.id === selectedId}
              onSelect={() => onSelect(business.id)}
              positionClassName={NODE_LAYOUT[business.id].position}
            />
          ))}
        </motion.div>
      </div>

      {/* Accessible Mobile Stacked Fallback Selector */}
      <div className="space-y-3 sm:hidden">
        <div
          className="flex items-center gap-3.5 rounded-[var(--radius-sm)] border border-[#D4AF67]/45 p-4"
          style={{
            background:
              'linear-gradient(135deg, #102333 0%, #0B1421 60%, #070B12 100%)',
          }}
        >
          <BrandEmblem size={30} />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.06em] text-[var(--color-text-primary)]">
              Swarnim <span className="text-[var(--color-accent-gold)]">Inotecs</span>
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">
              Central parent company hub
            </p>
          </div>
        </div>

        <div className="space-y-2.5 border-l border-[var(--color-border-subtle)] pl-4">
          {businesses.map((business) => (
            <BusinessNode
              key={business.id}
              business={business}
              selected={business.id === selectedId}
              onSelect={() => onSelect(business.id)}
              compact
            />
          ))}
        </div>
      </div>
    </div>
  );
}
