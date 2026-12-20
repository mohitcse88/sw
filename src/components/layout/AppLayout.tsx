import type { ReactNode } from 'react';
import { ScrollProgressRule } from '@/src/components/motion/ScrollProgressRule';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { PageTransition } from './PageTransition';
import { ScrollManager } from './ScrollManager';

interface AppLayoutProps {
  routeKey: string;
  bleedTop?: boolean;
  children: ReactNode;
}

/**
 * Global application shell enforcing semantic landmarks:
 * Skip link -> Header (Navbar) -> Main (PageTransition + Route) -> Footer
 */
export function AppLayout({ routeKey, bleedTop = false, children }: AppLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg-deep-space)] text-[var(--color-text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-[var(--radius-xs)] focus:bg-[var(--color-accent-cyan)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-text-inverse)]"
      >
        Skip to main content
      </a>

      <ScrollProgressRule />
      <ScrollManager />
      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className={`flex flex-1 flex-col focus:outline-none ${bleedTop ? 'pt-0' : 'pt-[64px] md:pt-[78px]'}`}
      >
        <PageTransition routeKey={routeKey}>{children}</PageTransition>
      </main>

      <Footer />
    </div>
  );
}
