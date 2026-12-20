import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { DESKTOP_NAV_ITEMS } from '@/src/constants/navigation';
import { useAppRouter } from '@/src/context/RouterContext';
import { cn } from '@/src/utils/cn';
import { EcosystemDropdown } from './EcosystemDropdown';

export function DesktopNavigation() {
  const { currentPath, navigate } = useAppRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownContainerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const dropdownId = useId();

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openDropdown = useCallback(() => {
    clearCloseTimer();
    setDropdownOpen(true);
  }, [clearCloseTimer]);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setDropdownOpen(false);
    }, 150);
  }, [clearCloseTimer]);

  const closeDropdown = useCallback(
    (returnFocus = false) => {
      clearCloseTimer();
      setDropdownOpen(false);
      if (returnFocus) {
        triggerRef.current?.focus();
      }
    },
    [clearCloseTimer]
  );

  // Close dropdown on outside click
  useEffect(() => {
    if (!dropdownOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(event.target as Node)
      ) {
        closeDropdown(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [dropdownOpen, closeDropdown]);

  // Close dropdown on route change
  useEffect(() => {
    closeDropdown(false);
  }, [currentPath, closeDropdown]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  const isNavItemActive = (path: string, matchPrefixes?: string[]) => {
    if (!currentPath) return false;
    if (matchPrefixes && matchPrefixes.length > 0) {
      return matchPrefixes.includes(currentPath);
    }
    return currentPath === path;
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="hidden lg:flex items-center gap-5 xl:gap-7"
    >
      {DESKTOP_NAV_ITEMS.map((item) => {
        const active = isNavItemActive(item.path, item.matchPrefixes);

        if (item.hasDropdown) {
          return (
            <div
              key={item.path}
              ref={dropdownContainerRef}
              className="relative"
              onPointerEnter={openDropdown}
              onPointerLeave={scheduleClose}
            >
              <button
                ref={triggerRef}
                type="button"
                aria-expanded={dropdownOpen}
                aria-controls={dropdownId}
                aria-current={active ? 'page' : undefined}
                onClick={() => (dropdownOpen ? closeDropdown(false) : openDropdown())}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown') {
                    event.preventDefault();
                    openDropdown();
                    requestAnimationFrame(() => {
                      const first = document
                        .getElementById(dropdownId)
                        ?.querySelector<HTMLAnchorElement>('a[data-dropdown-item="true"]');
                      first?.focus();
                    });
                  } else if (event.key === 'Escape' && dropdownOpen) {
                    event.preventDefault();
                    closeDropdown(true);
                  }
                }}
                className={cn(
                  'relative inline-flex items-center gap-1.5 py-2.5 text-[14.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-[var(--duration-micro)] ease-[var(--ease-standard)]',
                  active || dropdownOpen
                    ? 'text-[var(--color-accent-cyan)]'
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                )}
              >
                <span>{item.label}</span>
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 transition-transform duration-[var(--duration-micro)] ease-[var(--ease-standard)]',
                    dropdownOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
                {active && (
                  <motion.span
                    layoutId="desktop-nav-active-underline"
                    aria-hidden="true"
                    transition={{ duration: 0.28, ease: MOTION_EASING.standard }}
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--color-accent-cyan)]"
                  />
                )}
              </button>

              <EcosystemDropdown
                id={dropdownId}
                open={dropdownOpen}
                onClose={closeDropdown}
                onPointerEnter={openDropdown}
                onPointerLeave={scheduleClose}
              />
            </div>
          );
        }

        return (
          <a
            key={item.path}
            href={item.path}
            aria-current={active ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              navigate(item.path);
            }}
            className={cn(
              'group relative inline-flex items-center py-2.5 text-[14.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-[var(--duration-micro)] ease-[var(--ease-standard)]',
              active
                ? 'text-[var(--color-accent-cyan)]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            )}
          >
            <span>{item.label}</span>
            {active ? (
              <motion.span
                layoutId="desktop-nav-active-underline"
                aria-hidden="true"
                transition={{ duration: 0.28, ease: MOTION_EASING.standard }}
                className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--color-accent-cyan)]"
              />
            ) : (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[var(--color-accent-cyan)]/60 transition-transform duration-[var(--duration-micro)] ease-[var(--ease-standard)] group-hover:scale-x-100"
              />
            )}
          </a>
        );
      })}
    </nav>
  );
}
