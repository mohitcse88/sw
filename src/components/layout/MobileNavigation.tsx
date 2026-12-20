import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { BrandEmblem, Button } from '@/src/components/ui';
import { BUSINESS_VERTICALS_DATA } from '@/src/constants/businesses';
import { DESKTOP_NAV_ITEMS, HEADER_CTA, MOBILE_EXTRA_LINKS } from '@/src/constants/navigation';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { cn } from '@/src/utils/cn';

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileNavigation({ open, onClose, returnFocusRef }: MobileNavigationProps) {
  const { currentPath, navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();
  const [ecosystemExpanded, setEcosystemExpanded] = useState(true);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus to close control for immediate keyboard access
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        returnFocusRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose, returnFocusRef]);

  const handleNavigate = (to: string) => {
    navigate(to);
    onClose();
  };

  const handleClose = () => {
    onClose();
    requestAnimationFrame(() => returnFocusRef.current?.focus());
  };

  const isEcosystemActive =
    currentPath === '/ecosystem' ||
    currentPath === '/academy' ||
    currentPath === '/goinjob' ||
    currentPath === '/easytoshop';

  const navOrder = [
    ...DESKTOP_NAV_ITEMS,
    ...MOBILE_EXTRA_LINKS,
  ];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.22 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#04070D]/82 backdrop-blur-sm"
          />

          {/* Slide-in Drawer */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { x: '100%' }}
            animate={{ x: 0, opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: prefersReduced ? 0.01 : 0.3, ease: MOTION_EASING.standard }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[360px] flex-col border-l border-[var(--color-border-subtle)] bg-[#070B12] shadow-[var(--shadow-modal)]"
          >
            {/* Drawer Header */}
            <div className="flex h-[64px] shrink-0 items-center justify-between border-b border-[var(--color-border-subtle)] px-5">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('/');
                }}
                className="inline-flex items-center gap-2.5 whitespace-nowrap"
              >
                <BrandEmblem size={26} />
                <span className="text-base font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
                  Swarnim Inotecs
                </span>
              </a>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={handleClose}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--color-border-subtle)] text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-hover)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Navigation Items */}
            <nav aria-label="Mobile menu" className="flex-1 overflow-y-auto px-5 py-5">
              <ul className="space-y-1">
                {navOrder.map((item, idx) => {
                  const isActive = item.hasDropdown ? isEcosystemActive : currentPath === item.path;
                  const displayLabel = item.path === '/about' ? 'About Us' : item.label;

                  if (item.hasDropdown) {
                    return (
                      <motion.li
                        key={item.path}
                        initial={prefersReduced ? false : { opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: prefersReduced ? 0 : idx * 0.03,
                          duration: 0.24,
                          ease: MOTION_EASING.standard,
                        }}
                      >
                        <button
                          type="button"
                          aria-expanded={ecosystemExpanded}
                          onClick={() => setEcosystemExpanded((prev) => !prev)}
                          className={cn(
                            'flex min-h-[48px] w-full items-center justify-between rounded-[var(--radius-xs)] px-3 text-[15px] font-medium transition-colors cursor-pointer',
                            isActive
                              ? 'text-[var(--color-accent-cyan)]'
                              : 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-elevated)]'
                          )}
                        >
                          <span>{displayLabel}</span>
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 transition-transform duration-200',
                              ecosystemExpanded && 'rotate-180'
                            )}
                            aria-hidden="true"
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {ecosystemExpanded && (
                            <motion.div
                              initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                              transition={{ duration: prefersReduced ? 0.01 : 0.22, ease: MOTION_EASING.standard }}
                              className="overflow-hidden"
                            >
                              <ul className="mt-1 mb-2 ml-3 space-y-0.5 border-l border-[var(--color-border-subtle)] pl-3">
                                <li>
                                  <a
                                    href="/ecosystem"
                                    aria-current={currentPath === '/ecosystem' ? 'page' : undefined}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      handleNavigate('/ecosystem');
                                    }}
                                    className={cn(
                                      'flex min-h-[44px] items-center rounded-[var(--radius-xs)] px-3 text-sm font-medium transition-colors',
                                      currentPath === '/ecosystem'
                                        ? 'text-[var(--color-accent-cyan)]'
                                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                                    )}
                                  >
                                    View Entire Ecosystem
                                  </a>
                                </li>
                                {BUSINESS_VERTICALS_DATA.map((vertical) => {
                                  const activeVertical = currentPath === vertical.route;
                                  return (
                                    <li key={vertical.id}>
                                      <a
                                        href={vertical.route}
                                        aria-current={activeVertical ? 'page' : undefined}
                                        onClick={(e) => {
                                          e.preventDefault();
                                          handleNavigate(vertical.route);
                                        }}
                                        className={cn(
                                          'flex min-h-[44px] flex-col justify-center rounded-[var(--radius-xs)] px-3 py-2 transition-colors',
                                          activeVertical
                                            ? 'text-[var(--color-accent-cyan)]'
                                            : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                                        )}
                                      >
                                        <span className="text-sm font-medium leading-tight">
                                          {vertical.name}
                                        </span>
                                        <span className="mt-0.5 text-[11px] text-[var(--color-text-muted)]">
                                          {vertical.domain}
                                        </span>
                                      </a>
                                    </li>
                                  );
                                })}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.li>
                    );
                  }

                  return (
                    <motion.li
                      key={item.path}
                      initial={prefersReduced ? false : { opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: prefersReduced ? 0 : idx * 0.03,
                        duration: 0.24,
                        ease: MOTION_EASING.standard,
                      }}
                    >
                      <a
                        href={item.path}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigate(item.path);
                        }}
                        className={cn(
                          'flex min-h-[48px] items-center justify-between rounded-[var(--radius-xs)] px-3 text-[15px] font-medium transition-colors',
                          isActive
                            ? 'text-[var(--color-accent-cyan)]'
                            : 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-elevated)]'
                        )}
                      >
                        <span>{displayLabel}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-px w-4 bg-[var(--color-accent-cyan)]"
                          />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Drawer CTA Footer */}
            <div className="shrink-0 border-t border-[var(--color-border-subtle)] p-5">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => handleNavigate(HEADER_CTA.href)}
                className="w-full"
              >
                {HEADER_CTA.label}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
