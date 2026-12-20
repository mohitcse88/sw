import { useCallback, useEffect, useState } from 'react';
import { VALID_PROJECT_SLUGS } from '@/src/constants/projects';
import { ALL_REGISTERED_ROUTES } from '@/src/constants/routes';
import type { RoutePath } from '@/src/types/brand';

const VALID_PATHS = new Set<string>(ALL_REGISTERED_ROUTES.map((route) => route.path));
const PROJECT_DETAIL_PATTERN = /^\/projects\/([^/]+)$/;

function normalizePathname(raw: string): string {
  const withoutTrailing = raw.replace(/\/+$/, '');
  return withoutTrailing === '' ? '/' : withoutTrailing;
}

function matchProjectSlug(pathname: string): string | null {
  const match = PROJECT_DETAIL_PATTERN.exec(pathname);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

export interface RouterLocation {
  pathname: string;
  search: string;
  hash: string;
}

export interface RouterState {
  location: RouterLocation;
  currentPath: RoutePath | null;
  projectSlug: string | null;
  isNotFound: boolean;
  queryParams: URLSearchParams;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

function readWindowLocation(): RouterLocation {
  if (typeof window === 'undefined') {
    return { pathname: '/', search: '', hash: '' };
  }
  return {
    pathname: normalizePathname(window.location.pathname),
    search: window.location.search,
    hash: window.location.hash,
  };
}

/**
 * History API multi-page routing engine supporting:
 * - Direct URL access & page refresh
 * - Dynamic /projects/:slug project detail routes
 * - Browser back / forward navigation
 * - Query parameters & hash preservation
 * - Genuine 404 Not Found detection
 */
export function useRouter(): RouterState {
  const [location, setLocation] = useState<RouterLocation>(readWindowLocation);

  useEffect(() => {
    const handlePopState = () => {
      setLocation(readWindowLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    if (typeof window === 'undefined') return;

    const url = new URL(to, window.location.origin);
    const nextPathname = normalizePathname(url.pathname);
    const nextSearch = url.search;
    const nextHash = url.hash;
    const fullTarget = `${nextPathname}${nextSearch}${nextHash}`;
    const currentFull = `${normalizePathname(window.location.pathname)}${window.location.search}${window.location.hash}`;

    if (fullTarget !== currentFull) {
      if (options?.replace) {
        window.history.replaceState({}, '', fullTarget);
      } else {
        window.history.pushState({}, '', fullTarget);
      }
    }

    setLocation({ pathname: nextPathname, search: nextSearch, hash: nextHash });
  }, []);

  const rawSlug = matchProjectSlug(location.pathname);
  const isValidProject = rawSlug !== null && VALID_PROJECT_SLUGS.has(rawSlug);
  const isStaticRoute = VALID_PATHS.has(location.pathname);

  const isNotFound = !isStaticRoute && !isValidProject;
  const projectSlug = isValidProject ? rawSlug : null;
  const currentPath: RoutePath | null = isStaticRoute
    ? (location.pathname as RoutePath)
    : isValidProject
      ? '/projects'
      : null;

  const queryParams = new URLSearchParams(location.search);

  return { location, currentPath, projectSlug, isNotFound, queryParams, navigate };
}
