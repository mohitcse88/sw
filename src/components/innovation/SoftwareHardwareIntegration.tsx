import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import {
  INNOVATION_ASSETS,
  INTEGRATION_FLOW_STEPS,
  SOFTWARE_HW_SPLIT,
} from '@/src/constants/innovation';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Section 3 — Split-screen Software & Hardware Integration experience with an animated
 * conceptual flow: Sensor Input → Software Logic → Control Output → Physical Action.
 */
export function SoftwareHardwareIntegration() {
  const prefersReduced = useReducedMotionPref();

  return (
    <section
      aria-label="Software and Hardware Integration"
      className="relative overflow-hidden border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker="SYSTEMS INTEGRATION"
            title="Digital intelligence meets physical engineering."
            description="Meaningful modern engineering rarely stops at software or hardware alone. True capability emerges when sensing, logic, control, and physical motion operate together."
            align="center"
            accent="cyan"
          />
        </Reveal>

        {/* Two-column Software / Hardware Environments */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Software */}
          <Reveal className="flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)]">
            <ImageOverlay
              src={INNOVATION_ASSETS.softwareEnv}
              alt={INNOVATION_ASSETS.softwareEnvAlt}
              aspectRatio="4/3"
              treatment="cinematic-bottom"
              className="rounded-none border-x-0 border-t-0"
            />
            <div className="p-6 md:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-cyan)]">
                {SOFTWARE_HW_SPLIT.software.kicker}
              </p>
              <h3 className="mt-2 text-xl font-medium text-[var(--color-text-primary)]">
                {SOFTWARE_HW_SPLIT.software.title}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[var(--color-text-secondary)]">
                {SOFTWARE_HW_SPLIT.software.items.map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[var(--color-accent-cyan)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Hardware */}
          <Reveal delay={0.08} className="flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)]">
            <ImageOverlay
              src={INNOVATION_ASSETS.circuitMacro}
              alt={INNOVATION_ASSETS.circuitMacroAlt}
              aspectRatio="4/3"
              treatment="cinematic-bottom"
              className="rounded-none border-x-0 border-t-0"
            />
            <div className="p-6 md:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-gold)]">
                {SOFTWARE_HW_SPLIT.hardware.kicker}
              </p>
              <h3 className="mt-2 text-xl font-medium text-[var(--color-text-primary)]">
                {SOFTWARE_HW_SPLIT.hardware.title}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[var(--color-text-secondary)]">
                {SOFTWARE_HW_SPLIT.hardware.items.map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-[var(--color-accent-gold)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Central Conceptual Signal Flow Bridge */}
        <div className="mt-10 rounded-[var(--radius-md)] border border-[var(--color-accent-cyan)]/28 bg-[var(--color-bg-deep-space)]/90 p-6 md:p-8">
          <p className="mb-6 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
            Conceptual Control Loop · Information to Physical Response
          </p>

          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-7 md:gap-2">
            {INTEGRATION_FLOW_STEPS.map((step, idx) => (
              <div key={step.id} className="contents">
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={MOTION_VIEWPORT}
                  transition={{
                    duration: 0.45,
                    delay: prefersReduced ? 0 : idx * 0.1,
                    ease: MOTION_EASING.smooth,
                  }}
                  className="flex flex-col items-start md:items-center md:text-center"
                >
                  <span className="font-mono text-[11px] tabular-nums text-[var(--color-accent-cyan)]">
                    0{idx + 1}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[var(--color-text-primary)]">
                    {step.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
                    {step.detail}
                  </p>
                </motion.div>

                {idx < INTEGRATION_FLOW_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-start md:justify-center text-[var(--color-accent-cyan)]/70"
                  >
                    <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
