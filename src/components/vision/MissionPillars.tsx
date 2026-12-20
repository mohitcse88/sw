import { Reveal } from '@/src/components/motion/Reveal';
import { MISSION_PILLARS } from '@/src/constants/vision';

export function MissionPillars() {
  return (
    <div className="relative mt-14 border-t border-[var(--color-border-subtle)] pt-10">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        {MISSION_PILLARS.map((pillar, index) => (
          <Reveal key={pillar.title} delay={index * 0.06} className="flex flex-col">
            <span className="font-mono text-xs font-medium tabular-nums text-[var(--color-accent-cyan)]">
              {pillar.index}
            </span>
            <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-[var(--color-text-primary)]">
              {pillar.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {pillar.description}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
