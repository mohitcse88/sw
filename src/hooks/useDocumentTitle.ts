import { useEffect } from 'react';

interface DocumentMetadata {
  title: string;
  description: string;
}

/**
 * Updates document <title>, standard description, and OpenGraph meta tags
 * dynamically whenever the active route changes.
 */
export function useDocumentTitle({ title, description }: DocumentMetadata): void {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    document.title = title;

    const updateMeta = (selector: string, attribute: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute(attribute, value);
      }
    };

    updateMeta('meta[name="description"]', 'content', description);
    updateMeta('meta[property="og:title"]', 'content', title);
    updateMeta('meta[property="og:description"]', 'content', description);
  }, [title, description]);
}
