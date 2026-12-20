import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { MOTION_DURATION, MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import { CONTACT_FAQS } from '@/src/constants/contact';

export function ContactFAQ() {
  const [openId, setOpenId] = useState<string | null>(CONTACT_FAQS[0]?.id ?? null);

  return (
    <section
      aria-labelledby="contact-faq-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[#070B14] py-20 sm:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
              Questions &amp; Guidance
            </p>
            <h2
              id="contact-faq-heading"
              className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-text-primary)]"
            >
              Frequently asked questions.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Clear guidance on how students, parents, schools, job seekers, innovators, and
              organizations can connect appropriately.
            </p>
          </Reveal>

          <div className="divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)] lg:col-span-8">
            {CONTACT_FAQS.map((item) => {
              const isOpen = openId === item.id;
              const triggerId = `contact-faq-trigger-${item.id}`;
              const panelId = `contact-faq-panel-${item.id}`;
              return (
                <div key={item.id}>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[var(--color-accent-cyan)] cursor-pointer"
                  >
                    <span className="font-display text-base font-semibold text-[var(--color-text-primary)] sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[var(--color-text-muted)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--color-accent-cyan)]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{
                          duration: MOTION_DURATION.component,
                          ease: MOTION_EASING.standard,
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
