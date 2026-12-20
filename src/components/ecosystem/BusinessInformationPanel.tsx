import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Button } from '@/src/components/ui';
import type { EcosystemBusinessProfile } from '@/src/constants/ecosystem';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { cn } from '@/src/utils/cn';

interface BusinessInformationPanelProps {
  business: EcosystemBusinessProfile;
}

const accentText = {
  cyan: 'text-[#7AD8F3]',
  blue: 'text-[#79B1DC]',
  gold: 'text-[#D4AF67]',
};

const accentBorder = {
  cyan: 'border-[#7AD8F3]/40 hover:bg-[#7AD8F3]/14',
  blue: 'border-[#79B1DC]/40 hover:bg-[#79B1DC]/14',
  gold: 'border-[#D4AF67]/40 hover:bg-[#D4AF67]/14',
};

/**
 * Dynamic inline information panel synced to the selected orbital business node.
 * Keeps visitors inside the ecosystem context without opening separate modals.
 */
export function BusinessInformationPanel({ business }: BusinessInformationPanelProps) {
  const { navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();

  return (
    <div
      aria-live="polite"
      className="flex min-h-[460px] flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#0B1421]/92 p-7 md:p-9"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={business.id}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.26, ease: MOTION_EASING.standard }}
          className="flex h-full flex-col justify-between gap-7"
        >
          <div>
            <p className={cn('text-xs font-semibold tracking-[0.12em] uppercase', accentText[business.accent])}>
              {business.category}
            </p>
            <h3 className="mt-2.5 text-2xl md:text-3xl font-semibold tracking-tight text-[var(--color-text-primary)]">
              {business.name}
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
              {business.introduction}
            </p>

            <dl className="mt-6 space-y-4 border-t border-[var(--color-border-hairline)] pt-6 text-sm">
              <div>
                <dt className="text-xs font-medium text-[var(--color-text-muted)]">Core Purpose</dt>
                <dd className="mt-1 leading-relaxed text-[var(--color-text-primary)]">
                  {business.purpose}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--color-text-muted)]">Target Audience</dt>
                <dd className="mt-1 text-[var(--color-text-secondary)]">{business.audience}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                  Key Focus & Proposed Opportunities
                </dt>
                <dd className="mt-1 text-[var(--color-text-secondary)]">
                  {business.services.join(' · ')}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                  Relationship With the Wider Ecosystem
                </dt>
                <dd className="mt-1 leading-relaxed text-[var(--color-text-secondary)]">
                  {business.ecosystemRelationship}
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <Button
              variant="secondary"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate(business.route)}
              className={cn('text-[var(--color-text-primary)]', accentBorder[business.accent])}
            >
              {business.ctaLabel}
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
