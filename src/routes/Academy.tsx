import { RouteFoundation } from '@/src/components/shared/RouteFoundation';
import { getRouteDefinition } from '@/src/constants/routes';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';

export function Academy() {
  const route = getRouteDefinition('/academy')!;
  useDocumentTitle({ title: route.metaTitle, description: route.metaDescription });

  return (
    <RouteFoundation
      route={route}
      accent="cyan"
      eyebrow="Business Ecosystem · Swarnim Academy · Phase 7 Foundation"
      secondaryAction={{ label: 'View Entire Ecosystem', to: '/ecosystem' }}
    />
  );
}
