import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import { INNOVATION_ASSETS } from '@/src/constants/innovation';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

const IOT_FLOW = [
  { step: '01', label: 'Sensors', detail: 'Measure temperature, motion, or environment' },
  { step: '02', label: 'Connected Device', detail: 'Package readings with microcontroller logic' },
  { step: '03', label: 'Data Processing', detail: 'Aggregate and evaluate incoming signals' },
  { step: '04', label: 'User Interface', detail: 'Display clear status or informed actions' },
] as const;

const IOT_APPLICATIONS = [
  'Environmental monitoring',
  'Smart home systems',
  'Connected sensors',
  'Educational automation projects',
  'Intelligent monitoring concepts',
] as const;

/**
 * Section 10 — Internet of Things conceptual network and illustrative applications.
 */
export function IoTNetworkVisualization() {
  const prefersReduced = useReducedMotionPref();

  return (
    <section
      id="domain-iot"
      aria-label="Internet of Things"
      className="relative scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              kicker="INTERNET OF THINGS"
              title="Connecting devices to intelligent possibilities."
              description="Connected hardware gathers observations from the physical world, shares structured information, and supports thoughtful, responsive software applications."
              accent="cyan"
            />

            <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-[var(--color-border-subtle)] pt-6 sm:grid-cols-2">
              {IOT_APPLICATIONS.map((app) => (
                <li
                  key={app}
                  className="flex items-center gap-2.5 text-sm text-[var(--color-text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent-cyan)]"
                  />
                  <span>{app}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs text-[var(--color-text-muted)]">
              Illustrative conceptual architecture only—does not represent active commercial IoT deployments.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <ImageOverlay
              src={INNOVATION_ASSETS.iotAutomation}
              alt={INNOVATION_ASSETS.iotAutomationAlt}
              aspectRatio="4/3"
              treatment="subtle-vignette"
              zoomOnHover
            />
          </Reveal>
        </div>

        {/* Conceptual Animated IoT Network Pipeline */}
        <div className="mt-12 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] p-6 md:p-8">
          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-7 md:gap-2">
            {IOT_FLOW.map((node, idx) => (
              <div key={node.step} className="contents">
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={MOTION_VIEWPORT}
                  transition={{
                    duration: 0.45,
                    delay: prefersReduced ? 0 : idx * 0.09,
                    ease: MOTION_EASING.smooth,
                  }}
                  className="flex flex-col items-start md:items-center md:text-center"
                >
                  <span className="font-mono text-[11px] tabular-nums text-[var(--color-accent-cyan)]">
                    {node.step}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[var(--color-text-primary)]">
                    {node.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    {node.detail}
                  </p>
                </motion.div>

                {idx < IOT_FLOW.length - 1 && (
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
