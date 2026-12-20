import { RouteFoundation } from '@/src/components/shared/RouteFoundation';
import { getRouteDefinition } from '@/src/constants/routes';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';
import type { RoutePath } from '@/src/types/brand';

interface LegalDraftProps {
  path: Extract<RoutePath, '/privacy' | '/terms'>;
}

export function LegalDraft({ path }: LegalDraftProps) {
  const route = getRouteDefinition(path)!;
  useDocumentTitle({ title: route.metaTitle, description: route.metaDescription });

  return (
    <RouteFoundation
      route={route}
      accent="gold"
      eyebrow={`Draft Legal Route · ${route.path}`}
      secondaryAction={{ label: 'Return Home', to: '/' }}
    >
      <div className="max-w-2xl rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]/70 p-6 md:p-8">
        <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
          This draft route reserves the URL path and global layout for Swarnim Inotecs&apos; verified {route.title.toLowerCase()} documentation prior to public release.
        </p>
      </div>
    </RouteFoundation>
  );
}
