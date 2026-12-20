import { useEffect } from 'react';
import { useAppRouter } from '@/src/context/RouterContext';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Restores scroll position on route transitions while supporting hash targets
 * and respecting prefers-reduced-motion.
 */
export function ScrollManager() {
  const { location } = useAppRouter();
  const prefersReduced = useReducedMotionPref();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto',
    });
  }, [location.pathname, location.hash, prefersReduced]);

  return null;
}
