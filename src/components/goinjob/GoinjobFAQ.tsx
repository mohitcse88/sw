import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, SectionHeading } from '@/src/components/ui';
import { GOINJOB_FAQS } from '@/src/constants/goinjob';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { cn } from '@/src/utils/cn';

/**
 * Section 12 — Accessible keyboard-navigable accordion addressing common questions about Goinjob.
 */
export function GoinjobFAQ() {
  const [openId, setOpenId] = useState<string | null>(GOINJOB_FAQS[0]?.id ?? null);
  const prefersReduced = useReducedMotionPref();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-label="Frequently Asked Questions about Goinjob"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container narrow>
        <Reveal>
          <SectionHeading
            kicker="COMMON QUESTIONS"
            title="Clear answers about Goinjob."
            description="Straightforward context on how Goinjob fits within Swarnim Inotecs, who it serves, and how hiring decisions work."
            align="center"
            accent="cyan"
          />
        </Reveal>

        <Reveal delay={0.08} className="mt-12 border-t border-[var(--color-border-subtle)]">
          {GOINJOB_FAQS.map((item) => {
            const isOpen = openId === item.id;
            const triggerId = `goinjob-faq-trigger-${item.id}`;
            const panelId = `goinjob-faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className="border-b border-[var(--color-border-subtle)]"
              >
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[var(--color-accent-cyan)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]"
                >
                  <span className="text-base font-medium text-[var(--color-text-primary)]">
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      'h-5 w-5 shrink-0 text-[#79B1DC] transition-transform duration-[var(--duration-micro)]',
                      isOpen && 'rotate-180 text-[var(--color-accent-cyan)]'
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: prefersReduced ? 0 : 0.28, ease: MOTION_EASING.smooth }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[68ch] pb-6 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
