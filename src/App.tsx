/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { AppLayout } from '@/src/components/layout/AppLayout';
import { GridOverlay } from '@/src/components/layout/GridOverlay';
import { MotionProvider } from '@/src/components/motion/MotionConfig';
import { Modal } from '@/src/components/ui';
import { ALL_REGISTERED_ROUTES, getRouteDefinition } from '@/src/constants/routes';
import { RouterProvider, useAppRouter } from '@/src/context/RouterContext';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import { DesignSystemPreview } from '@/src/pages/DesignSystemPreview';
import { About } from '@/src/routes/About';
import { Academy } from '@/src/routes/Academy';
import { Careers } from '@/src/routes/Careers';
import { Contact } from '@/src/routes/Contact';
import { EasyToShop } from '@/src/routes/EasyToShop';
import { Ecosystem } from '@/src/routes/Ecosystem';
import { Goinjob } from '@/src/routes/Goinjob';
import { Home } from '@/src/routes/Home';
import { Innovation } from '@/src/routes/Innovation';
import { LegalDraft } from '@/src/routes/LegalDraft';
import { NotFound } from '@/src/routes/NotFound';
import { ProjectDetail } from '@/src/routes/ProjectDetail';
import { Projects } from '@/src/routes/Projects';
import { Vision } from '@/src/routes/Vision';

function DesignSystemRouteWrapper({
  gridOverlayVisible,
  onToggleGridOverlay,
  onOpenRouteMap,
}: {
  gridOverlayVisible: boolean;
  onToggleGridOverlay: (visible: boolean) => void;
  onOpenRouteMap: () => void;
}) {
  const { navigate } = useAppRouter();
  const route = getRouteDefinition('/design-system')!;
  useDocumentTitle({ title: route.metaTitle, description: route.metaDescription });

  return (
    <DesignSystemPreview
      gridOverlayVisible={gridOverlayVisible}
      onToggleGridOverlay={onToggleGridOverlay}
      onNavigate={navigate}
      onOpenRouteMap={onOpenRouteMap}
    />
  );
}

function AppShell() {
  const { currentPath, projectSlug, isNotFound, location, navigate } = useAppRouter();
  const [gridOverlayVisible, setGridOverlayVisible] = useState(false);
  const [routeMapOpen, setRouteMapOpen] = useState(false);

  const renderRoute = () => {
    if (isNotFound || !currentPath) {
      return <NotFound />;
    }

    if (projectSlug) {
      return <ProjectDetail slug={projectSlug} />;
    }

    switch (currentPath) {
      case '/':
        return <Home />;
      case '/about':
        return <About />;
      case '/ecosystem':
        return <Ecosystem />;
      case '/academy':
        return <Academy />;
      case '/goinjob':
        return <Goinjob />;
      case '/easytoshop':
        return <EasyToShop />;
      case '/innovation':
        return <Innovation />;
      case '/projects':
        return <Projects />;
      case '/vision':
        return <Vision />;
      case '/careers':
        return <Careers />;
      case '/contact':
        return <Contact />;
      case '/privacy':
        return <LegalDraft path="/privacy" />;
      case '/terms':
        return <LegalDraft path="/terms" />;
      case '/design-system':
        return (
          <DesignSystemRouteWrapper
            gridOverlayVisible={gridOverlayVisible}
            onToggleGridOverlay={setGridOverlayVisible}
            onOpenRouteMap={() => setRouteMapOpen(true)}
          />
        );
      default:
        return <NotFound />;
    }
  };

  return (
    <AppLayout
      routeKey={location.pathname}
      bleedTop={
        currentPath === '/' ||
        currentPath === '/ecosystem' ||
        currentPath === '/goinjob' ||
        currentPath === '/easytoshop' ||
        currentPath === '/innovation' ||
        currentPath === '/projects' ||
        currentPath === '/vision' ||
        currentPath === '/careers' ||
        currentPath === '/contact' ||
        Boolean(projectSlug)
      }
    >
      {renderRoute()}

      <GridOverlay visible={gridOverlayVisible && currentPath === '/design-system'} />

      <Modal
        open={routeMapOpen}
        onClose={() => setRouteMapOpen(false)}
        title="Website Route Architecture"
        description="Complete multi-page route structure across Swarnim Inotecs. Select any route to navigate directly."
        maxWidth="xl"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ALL_REGISTERED_ROUTES.map((route) => {
            const isActive = route.path === currentPath;
            return (
              <button
                key={route.path}
                type="button"
                onClick={() => {
                  navigate(route.path);
                  setRouteMapOpen(false);
                }}
                className={`group flex flex-col justify-between rounded-[var(--radius-sm)] border p-4 text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[var(--color-accent-cyan-border)] bg-[var(--color-accent-cyan-muted)]'
                    : 'border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-hover)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs text-[var(--color-accent-cyan)]">
                      {route.path}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--color-text-primary)]">
                      {route.label}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--color-text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-text-primary)]" />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {route.plannedPhase} · {route.summary}
                </p>
              </button>
            );
          })}
        </div>
      </Modal>
    </AppLayout>
  );
}

export default function App() {
  return (
    <MotionProvider>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </MotionProvider>
  );
}
