import { Menu } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BrandEmblem, Button, Container } from '@/src/components/ui';
import { HEADER_CTA } from '@/src/constants/navigation';
import { useAppRouter } from '@/src/context/RouterContext';
import { cn } from '@/src/utils/cn';
import { DesktopNavigation } from './DesktopNavigation';
import { MobileNavigation } from './MobileNavigation';

/**
 * Global sticky navigation bar transitioning smoothly on scroll
 * from subtly tinted transparency to opaque elevated navy glass.
 */
export function Navbar() {
  const { currentPath, navigate } = useAppRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Automatically close mobile drawer whenever route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 h-[64px] md:h-[78px] w-full transition-[background-color,border-color,backdrop-filter] duration-300 ease-[var(--ease-standard)]',
          scrolled
            ? 'border-b border-[var(--color-border-subtle)] bg-[#070B12]/90 backdrop-blur-md'
            : 'border-b border-transparent bg-[#070B12]/42 backdrop-blur-[4px]'
        )}
      >
        <Container className="flex h-full items-center justify-between gap-6">
          {/* Left: Brand logo + wordmark */}
          <a
            href="/"
            aria-label="Swarnim Inotecs Home"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
          >
            <BrandEmblem size={28} />
            <span className="text-[17px] md:text-[18px] font-semibold tracking-[-0.02em] text-[var(--color-text-primary)]">
              Swarnim{' '}
              <span className="text-[var(--color-accent-gold)]">Inotecs</span>
            </span>
          </a>

          {/* Center: Desktop Navigation */}
          <DesktopNavigation />

          {/* Right: Explore Opportunities CTA + Mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Button
              variant="secondary"
              size="md"
              onClick={() => navigate(HEADER_CTA.href)}
              className="hidden lg:inline-flex min-h-[44px] px-4 xl:px-5 text-[14px] border-[var(--color-accent-cyan-border)] text-[var(--color-text-primary)] hover:bg-[var(--color-accent-cyan-muted)]"
            >
              {HEADER_CTA.label}
            </Button>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--color-border-subtle)] bg-[#0B1421]/60 text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-hover)] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </header>

      <MobileNavigation
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        returnFocusRef={menuButtonRef}
      />
    </>
  );
}
