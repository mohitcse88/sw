import { createContext, useContext, type ReactNode } from 'react';
import { useRouter, type RouterState } from '@/src/hooks/useRouter';

const RouterContext = createContext<RouterState | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  return <RouterContext.Provider value={router}>{children}</RouterContext.Provider>;
}

export function useAppRouter(): RouterState {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useAppRouter must be used inside a RouterProvider.');
  }
  return context;
}
