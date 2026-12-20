import { motion } from 'framer-motion';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import { INNOVATION_ASSETS } from '@/src/constants/innovation';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

const EMBEDDED_TOPICS = [
  'Electronic components',
  'Circuit fundamentals',
  'Microcontrollers',
  'Sensors',
  'Embedded programming',
  'Signal processing concepts',
  'Hardware-software integration',
] as const;

/**
 * Section 8 — Electronics & Embedded Systems with subtle animated schematic trace paths.
 */
export function EmbeddedSystemsSection() {
  const prefersReduced = useReducedMotionPref();

  return (
    <section
      id="domain-embedded"
      aria-label="Electronics and Embedded Systems"
      className="relative overflow-hidden scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      {/* Subtle animated schematic trace background lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-18"
        fill="none"
      >
        <motion.path
          d="M0 90 H240 L290 140 H610 L650 100 H920"
          stroke="#7AD8F3"
          strokeWidth="1"
          initial={prefersReduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={MOTION_VIEWPORT}
          transition={{ duration: 1.4, ease: MOTION_EASING.smooth }}
        />
        <motion.path
          d="M1440 320 H1160 L1110 270 H830"
          stroke="#D4AF67"
          strokeWidth="1"
          initial={prefersReduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={MOTION_VIEWPORT}
          transition={{ duration: 1.3, delay: 0.15, ease: MOTION_EASING.smooth }}
        />
        <circle cx="290" cy="140" r="3" fill="#7AD8F3" />
        <circle cx="1110" cy="270" r="3" fill="#D4AF67" />
      </svg>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <ImageOverlay
              src={INNOVATION_ASSETS.circuitMacro}
              alt={INNOVATION_ASSETS.circuitMacroAlt}
              aspectRatio="4/3"
              treatment="subtle-vignette"
              zoomOnHover
            />
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeading
              kicker="ELECTRONICS & EMBEDDED SYSTEMS"
              title="Engineering intelligence at the component level."
              description="Electronics and embedded systems translate physical signals into digital behavior—giving sensors, motors, and hardware assemblies programmable purpose."
              accent="gold"
            />

            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-[var(--color-border-subtle)] pt-6 sm:grid-cols-2">
              {EMBEDDED_TOPICS.map((topic) => (
                <li
                  key={topic}
                  className="flex items-center gap-2.5 text-sm text-[var(--color-text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent-gold)]"
                  />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs leading-relaxed text-[var(--color-text-muted)]">
              Conceptual overview for educational awareness—no hazardous practical circuitry instructions are presented.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
