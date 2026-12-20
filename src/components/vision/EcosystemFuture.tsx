import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { MOTION_EASING, MOTION_VIEWPORT } from '@/src/components/motion/motionTokens';
import { Button, Container } from '@/src/components/ui';
import { ECOSYSTEM_VISION_NODES } from '@/src/constants/vision';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

export function EcosystemFuture() {
  const { navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();

  return (
    <section
      id="ecosystem-future"
      aria-labelledby="ecosystem-future-heading"
      className="scroll-mt-20 border-t border-[var(--color-border-subtle)] bg-[#050912] py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
              Ecosystem Alignment
            </p>
            <h2
              id="ecosystem-future-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-balance text-[var(--color-text-primary)] sm:text-4xl lg:text-5xl"
            >
              One ecosystem. Many possibilities.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
              Three complementary businesses align education, employment, and innovation so
              curiosity can grow into capability, career direction, and meaningful creation.
            </p>
          </div>
          <Button
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            onClick={() => navigate('/ecosystem')}
          >
            Explore Our Business Ecosystem
          </Button>
        </Reveal>

        {/* Connected ecosystem architecture graphic */}
        <div className="relative mt-16">
          {/* Central parent anchor */}
          <Reveal className="flex justify-center">
            <div className="rounded-[var(--radius-sm)] border border-[var(--color-accent-cyan-border)] bg-[#080E1A] px-7 py-4 text-center">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--color-accent-cyan)] uppercase">
                Parent Vision
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-[var(--color-text-primary)]">
                Swarnim Inotecs
              </p>
            </div>
          </Reveal>

          {/* Animated SVG connection lines on desktop */}
          <div className="mx-auto hidden h-12 max-w-4xl md:block" aria-hidden="true">
            <svg viewBox="0 0 800 60" className="h-full w-full" fill="none">
              <motion.path
                d="M400 0 V24 M133 24 H667 M133 24 V60 M400 24 V60 M667 24 V60"
                stroke="rgba(56, 189, 248, 0.4)"
                strokeWidth="1.25"
                initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 1.0, ease: MOTION_EASING.smooth }}
              />
            </svg>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:mt-0 md:grid-cols-3">
            {ECOSYSTEM_VISION_NODES.map((node, idx) => (
              <Reveal key={node.id} delay={idx * 0.08}>
                <button
                  type="button"
                  onClick={() => navigate(node.route)}
                  className="group flex h-full w-full flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#080E1A] p-7 text-left transition-colors hover:border-[var(--color-accent-cyan-border)] hover:bg-[#0C1424] cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-medium tracking-[0.16em] text-[var(--color-accent-cyan)] uppercase">
                          {node.role}
                        </p>
                        <h3 className="mt-2 font-display text-xl font-semibold text-[var(--color-text-primary)]">
                          {node.name}
                        </h3>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[var(--color-text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-accent-cyan)]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {node.description}
                    </p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
