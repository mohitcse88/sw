import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Reveal } from '@/src/components/motion/Reveal';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Button, Container, SectionHeading } from '@/src/components/ui';
import { ECOSYSTEM_NODES, type EcosystemNodeDetail } from '@/src/constants/home';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { EcosystemDiagram } from './EcosystemDiagram';

const accentLabelColor = {
  cyan: 'text-[var(--color-accent-cyan)]',
  gold: 'text-[var(--color-accent-gold)]',
  amber: 'text-[var(--color-accent-amber)]',
};

/**
 * Section 4 — Interactive Business Ecosystem
 * Combines the orbital diagram with a live detail panel updating on mouse, touch, or keyboard selection.
 */
export function EcosystemOverview() {
  const { navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();
  const [selectedId, setSelectedId] = useState<EcosystemNodeDetail['id']>('academy');

  const activeNode =
    ECOSYSTEM_NODES.find((node) => node.id === selectedId) ?? ECOSYSTEM_NODES[0];

  return (
    <section
      aria-label="Interactive Business Ecosystem"
      className="relative border-t border-[var(--color-border-hairline)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              kicker="Connected Ecosystem"
              title="One shared purpose. Three focused businesses."
              description="Select any business node to explore how Swarnim Academy, Goinjob, and EasyToShop reinforce one another inside Swarnim Inotecs."
              accent="cyan"
            />
          </Reveal>

          <Button
            variant="secondary"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => navigate('/ecosystem')}
            className="self-start lg:self-auto"
          >
            Explore Entire Ecosystem
          </Button>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Orbital Visualization */}
          <div className="lg:col-span-6">
            <EcosystemDiagram
              nodes={ECOSYSTEM_NODES}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          </div>

          {/* Adjacent Dynamic Detail Panel */}
          <div className="lg:col-span-6">
            <div
              aria-live="polite"
              className="min-h-[380px] rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] p-7 md:p-9"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeNode.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReduced ? 0.01 : 0.24, ease: MOTION_EASING.standard }}
                  className="flex h-full flex-col justify-between gap-6"
                >
                  <div>
                    <p className={`text-xs font-semibold tracking-[0.08em] uppercase ${accentLabelColor[activeNode.accent]}`}>
                      {activeNode.category}
                    </p>
                    <h3 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-[var(--color-text-primary)]">
                      {activeNode.name}
                    </h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
                      {activeNode.purpose}
                    </p>

                    <dl className="mt-6 space-y-4 border-t border-[var(--color-border-hairline)] pt-6 text-sm">
                      <div>
                        <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                          Target Audience
                        </dt>
                        <dd className="mt-1 text-[var(--color-text-primary)]">
                          {activeNode.targetAudience}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                          Focus Areas & Opportunities
                        </dt>
                        <dd className="mt-1 text-[var(--color-text-secondary)]">
                          {activeNode.offerings.join(' · ')}
                        </dd>
                      </div>

                      <div>
                        <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                          Ecosystem Connection
                        </dt>
                        <dd className="mt-1 text-[var(--color-text-secondary)] leading-relaxed">
                          {activeNode.ecosystemConnection}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div>
                    <Button
                      variant="primary"
                      size="md"
                      rightIcon={<ArrowRight className="h-4 w-4" />}
                      onClick={() => navigate(activeNode.route)}
                    >
                      {activeNode.ctaLabel}
                    </Button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
