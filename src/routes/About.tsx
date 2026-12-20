import { RouteFoundation } from '@/src/components/shared/RouteFoundation';
import { getRouteDefinition } from '@/src/constants/routes';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';

export function About() {
  const route = getRouteDefinition('/about')!;
  useDocumentTitle({ title: route.metaTitle, description: route.metaDescription });

  return (
    <RouteFoundation
      route={route}
      accent="gold"
      secondaryAction={{ label: 'View Mission & Vision', to: '/vision' }}
    />
  );
}
