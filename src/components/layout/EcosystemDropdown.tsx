import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Briefcase, Cpu, GraduationCap } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { BUSINESS_ECOSYSTEM_INTRO, BUSINESS_VERTICALS_DATA } from '@/src/constants/businesses';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { cn } from '@/src/utils/cn';

interface EcosystemDropdownProps {
  id: string;
  open: boolean;
  onClose: (returnFocus?: boolean) => void;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
}

const verticalIcons = {
  academy: GraduationCap,
  goinjob: Briefcase,
  easytoshop: Cpu,
};

const accentText = {
  cyan: 'text-[var(--color-accent-cyan)]',
  gold: 'text-[var(--color-accent-gold)]',
  amber: 'text-[var(--color-accent-amber)]',
};

const accentBorderHover = {
  cyan: 'hover:border-[var(--color-accent-cyan-border)]',
  gold: 'hover:border-[var(--color-accent-gold-border)]',
  amber: 'hover:border-[var(--color-accent-amber-border)]',
};

export function EcosystemDropdown({
  id,
  open,
  onClose,
  onPointerEnter,
  onPointerLeave,
}: EcosystemDropdownProps) {
  const { currentPath, navigate } = useAppRouter();
  const prefersReduced = useReducedMotionPref();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose(true);
        return;
      }

      if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Home' || event.key === 'End') {
        const items = Array.from(
          panelRef.current?.querySelectorAll<HTMLAnchorElement>('a[data-dropdown-item="true"]') ?? []
        );
        if (items.length === 0) return;

        const currentIndex = items.indexOf(document.activeElement as HTMLAnchorElement);
        let nextIndex = 0;

        if (event.key === 'ArrowDown') {
          nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % items.length;
        } else if (event.key === 'ArrowUp') {
          nextIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = items.length - 1;
        }

        event.preventDefault();
        items[nextIndex]?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const handleLinkClick = (path: string) => {
    navigate(path);
    onClose(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          id={id}
          role="region"
          aria-label="Business Ecosystem menu"
          onPointerEnter={onPointerEnter}
          onPointerLeave={onPointerLeave}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.22, ease: MOTION_EASING.standard }}
          className="absolute left-1/2 top-full z-50 w-[min(780px,calc(100vw-2rem))] -translate-x-1/2 pt-3"
        >
          <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[#0B1421]/96 shadow-[var(--shadow-modal)] backdrop-blur-xl">
            {/* Compact Header */}
            <div className="border-b border-[var(--color-border-hairline)] px-6 py-4">
              <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                {BUSINESS_ECOSYSTEM_INTRO.title}
              </p>
              <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                {BUSINESS_ECOSYSTEM_INTRO.description}
              </p>
            </div>

            {/* Three Verticals */}
            <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-3">
              {BUSINESS_VERTICALS_DATA.map((vertical) => {
                const Icon = verticalIcons[vertical.id];
                const isActive = currentPath === vertical.route;
                return (
                  <a
                    key={vertical.id}
                    href={vertical.route}
                    data-dropdown-item="true"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(vertical.route);
                    }}
                    className={cn(
                      'group flex flex-col justify-between rounded-[var(--radius-sm)] border p-4 transition-[background-color,border-color] duration-[var(--duration-micro)] ease-[var(--ease-standard)]',
                      isActive
                        ? 'border-[var(--color-accent-cyan-border)] bg-[var(--color-surface-hover)]'
                        : 'border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)]/55 hover:bg-[var(--color-surface-hover)]',
                      accentBorderHover[vertical.accent]
                    )}
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <Icon
                          className={cn('h-4 w-4 shrink-0', accentText[vertical.accent])}
                          aria-hidden="true"
                        />
                        <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                          {vertical.name}
                        </span>
                      </div>
                      <p className="mt-2 text-xs font-medium text-[var(--color-text-secondary)]">
                        {vertical.domain}
                      </p>
                      <p className="mt-2 text-[11px] leading-relaxed text-[var(--color-text-muted)]">
                        {vertical.highlights.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-secondary)] transition-colors group-hover:text-[var(--color-accent-cyan)]">
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-[var(--duration-micro)] group-hover:translate-x-0.5" />
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Footer Link */}
            <div className="flex items-center justify-between border-t border-[var(--color-border-hairline)] bg-[var(--color-bg-deep-space)]/60 px-6 py-3.5">
              <span className="text-xs text-[var(--color-text-muted)]">
                Connected parent-company architecture
              </span>
              <a
                href={BUSINESS_ECOSYSTEM_INTRO.viewAllPath}
                data-dropdown-item="true"
                aria-current={currentPath === '/ecosystem' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(BUSINESS_ECOSYSTEM_INTRO.viewAllPath);
                }}
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-cyan)] transition-colors hover:text-[var(--color-accent-cyan-hover)] whitespace-nowrap"
              >
                <span>{BUSINESS_ECOSYSTEM_INTRO.viewAllLabel}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-[var(--duration-micro)] group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
