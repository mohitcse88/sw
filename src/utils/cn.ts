/**
 * Lightweight conditional className combiner.
 * Avoids external runtime dependency overhead.
 */
export function cn(...classes: Array<string | undefined | null | false>): string {
  return classes.filter(Boolean).join(' ');
}
