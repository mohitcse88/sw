import { motion } from 'framer-motion';
import { Briefcase, Cpu, GraduationCap } from 'lucide-react';
import { BrandEmblem } from '@/src/components/ui';
import type { EcosystemNodeDetail } from '@/src/constants/home';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { cn } from '@/src/utils/cn';

interface EcosystemDiagramProps {
  nodes: EcosystemNodeDetail[];
  selectedId: EcosystemNodeDetail['id'];
  onSelect: (id: EcosystemNodeDetail['id']) => void;
}

const NODE_POSITIONS: Record<
  EcosystemNodeDetail['id'],
  { desktopStyle: string; svgLine: { x2: number; y2: number }; icon: typeof GraduationCap }
> = {
  academy: {
    desktopStyle: 'left-1/2 top-[7%] -translate-x-1/2',
    svgLine: { x2: 260, y2: 68 },
    icon: GraduationCap,
  },
  goinjob: {
    desktopStyle: 'left-[10%] bottom-[11%]',
    svgLine: { x2: 112, y2: 368 },
    icon: Briefcase,
  },
  easytoshop: {
    desktopStyle: 'right-[10%] bottom-[11%]',
    svgLine: { x2: 408, y2: 368 },
    icon: Cpu,
  },
};

const accentBorder = {
  cyan: 'border-[var(--color-accent-cyan-border)] bg-[#0E2433]',
  gold: 'border-[var(--color-accent-gold-border)] bg-[#231F16]',
  amber: 'border-[var(--color-accent-amber-border)] bg-[#241E15]',
};

const accentColor = {
  cyan: 'text-[var(--color-accent-cyan)]',
  gold: 'text-[var(--color-accent-gold)]',
  amber: 'text-[var(--color-accent-amber)]',
};

const strokeColor = {
  cyan: '#7AD8F3',
  gold: '#D4AF67',
  amber: '#F4CF93',
};

/**
 * Interactive orbital ecosystem visualization placing Swarnim Inotecs at the center
 * connected to Swarnim Academy, Goinjob, and EasyToShop.
 * Falls back cleanly to a stacked interactive selector list on narrow mobile viewports.
 */
export function EcosystemDiagram({ nodes, selectedId, onSelect }: EcosystemDiagramProps) {
  const prefersReduced = useReducedMotionPref();

  return (
    <div>
      {/* Desktop & Tablet Orbital Stage */}
      <div className="relative mx-auto hidden aspect-[1/0.92] w-full max-w-[520px] sm:block">
        {/* Orbital SVG Geometry */}
        <svg
          viewBox="0 0 520 478"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Ambient radial core glow */}
          <defs>
            <radialGradient id="swarnim-orbital-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(122, 216, 243, 0.14)" />
              <stop offset="55%" stopColor="rgba(212, 175, 103, 0.05)" />
              <stop offset="100%" stopColor="rgba(7, 11, 18, 0)" />
            </radialGradient>
          </defs>
          <circle cx="260" cy="240" r="215" fill="url(#swarnim-orbital-glow)" />

          {/* Concentric orbital tracks */}
          <circle
            cx="260"
            cy="240"
            r="176"
            stroke="rgba(255,255,255,0.11)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="260"
            cy="240"
            r="118"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="1"
          />
          <circle
            cx="260"
            cy="240"
            r="74"
            stroke="rgba(122,216,243,0.14)"
            strokeWidth="0.75"
          />

          {/* Subtle orbital rotation marker */}
          {!prefersReduced && (
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              style={{ originX: '260px', originY: '240px' }}
            >
              <circle cx="436" cy="240" r="2.5" fill="rgba(122,216,243,0.7)" />
              <circle cx="84" cy="240" r="2" fill="rgba(212,175,103,0.65)" />
            </motion.g>
          )}

          {/* Active & resting radial connection lines */}
          {nodes.map((node) => {
            const pos = NODE_POSITIONS[node.id];
            const isSelected = node.id === selectedId;
            return (
              <g key={node.id}>
                <line
                  x1="260"
                  y1="240"
                  x2={pos.svgLine.x2}
                  y2={pos.svgLine.y2}
                  stroke={isSelected ? strokeColor[node.accent] : 'rgba(255,255,255,0.14)'}
                  strokeWidth={isSelected ? 1.5 : 1}
                  strokeOpacity={isSelected ? 0.85 : 0.7}
                />
                {isSelected && !prefersReduced && (
                  <motion.circle
                    r="3.2"
                    fill={strokeColor[node.accent]}
                    initial={{ cx: 260, cy: 240, opacity: 0.9 }}
                    animate={{
                      cx: [260, pos.svgLine.x2],
                      cy: [240, pos.svgLine.y2],
                      opacity: [0.2, 1, 0.2],
                    }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Central Swarnim Inotecs Node */}
        <div className="pointer-events-none absolute left-1/2 top-[50%] flex h-[116px] w-[116px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[var(--color-accent-gold-border)] bg-[#0B1421] text-center shadow-[0_12px_40px_-10px_rgba(0,0,0,0.85)]">
          <BrandEmblem size={30} />
          <span className="mt-1.5 text-[11px] font-semibold tracking-tight text-[var(--color-text-primary)] leading-tight">
            Swarnim
            <br />
            Inotecs
          </span>
        </div>

        {/* Three Orbiting Business Nodes */}
        {nodes.map((node) => {
          const config = NODE_POSITIONS[node.id];
          const Icon = config.icon;
          const isSelected = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => onSelect(node.id)}
              onMouseEnter={() => onSelect(node.id)}
              aria-pressed={isSelected}
              className={cn(
                'absolute flex w-[148px] flex-col items-center gap-1.5 rounded-[var(--radius-sm)] border px-3.5 py-3 text-center transition-[background-color,border-color,transform] duration-[var(--duration-micro)] ease-[var(--ease-standard)] cursor-pointer',
                config.desktopStyle,
                isSelected
                  ? cn(accentBorder[node.accent], 'scale-[1.03] shadow-[0_14px_32px_-12px_rgba(0,0,0,0.75)]')
                  : 'border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-hover)]'
              )}
            >
              <Icon
                className={cn(
                  'h-4 w-4',
                  isSelected ? accentColor[node.accent] : 'text-[var(--color-text-secondary)]'
                )}
                aria-hidden="true"
              />
              <span className="text-[13px] font-semibold text-[var(--color-text-primary)] whitespace-nowrap">
                {node.name}
              </span>
              <span className="text-[10.5px] text-[var(--color-text-muted)] leading-tight">
                {node.category.replace(' Concept', '')}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile Stacked Node Selector */}
      <div className="space-y-3 sm:hidden">
        <div className="flex items-center gap-3 rounded-[var(--radius-sm)] border border-[var(--color-accent-gold-border)] bg-[var(--color-bg-dark-navy)] p-4">
          <BrandEmblem size={28} />
          <div>
            <p className="text-sm font-semibold text-[var(--color-text-primary)]">Swarnim Inotecs</p>
            <p className="text-xs text-[var(--color-text-muted)]">Parent technology ecosystem hub</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 pl-4 border-l border-[var(--color-border-subtle)]">
          {nodes.map((node) => {
            const Icon = NODE_POSITIONS[node.id].icon;
            const isSelected = node.id === selectedId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => onSelect(node.id)}
                aria-pressed={isSelected}
                className={cn(
                  'flex min-h-[52px] items-center justify-between rounded-[var(--radius-sm)] border px-4 py-3 text-left transition-colors cursor-pointer',
                  isSelected
                    ? accentBorder[node.accent]
                    : 'border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)]'
                )}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={cn(
                      'h-4 w-4 shrink-0',
                      isSelected ? accentColor[node.accent] : 'text-[var(--color-text-secondary)]'
                    )}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                      {node.name}
                    </p>
                    <p className="text-[11px] text-[var(--color-text-muted)]">{node.category}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
