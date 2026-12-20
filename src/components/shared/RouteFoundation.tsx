import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { BackgroundLight, Button, Container, Divider, SectionHeading } from '@/src/components/ui';
import { useAppRouter } from '@/src/context/RouterContext';
import type { RouteDefinition } from '@/src/types/brand';

interface RouteFoundationProps {
  route: RouteDefinition;
  accent?: 'cyan' | 'gold' | 'amber';
  eyebrow?: string;
  children?: ReactNode;
  secondaryAction?: {
    label: string;
    to: string;
  };
}

/**
 * Restrained architectural page foundation for Phase 2 routes.
 * Renders only authentic route metadata, concise intro prose, and reserved space
 * for upcoming phase compositions—zero fabricated metrics or operational claims.
 */
export function RouteFoundation({
  route,
  accent = 'cyan',
  eyebrow,
  children,
  secondaryAction,
}: RouteFoundationProps) {
  const { navigate } = useAppRouter();
  const kickerText = eyebrow ?? `${route.path} · ${route.plannedPhase} Foundation`;

  return (
    <section className="relative flex flex-1 flex-col justify-between overflow-hidden bg-[var(--color-bg-deep-space)] py-16 md:py-24">
      <BackgroundLight
        tone={accent === 'gold' ? 'gold' : accent === 'amber' ? 'amber' : 'cyan'}
        position="top-right"
      />
      <BackgroundLight tone="navy" position="top-left" />

      <Container className="relative">
        <div className="max-w-3xl">
          <SectionHeading
            kicker={kickerText}
            title={route.title}
            description={route.summary}
            accent={accent}
            level="h1"
          />

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              variant="primary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => navigate('/contact?inquiry=partnerships')}
            >
              Explore Opportunities
            </Button>
            {secondaryAction && (
              <Button
                variant="secondary"
                size="md"
                onClick={() => navigate(secondaryAction.to)}
              >
                {secondaryAction.label}
              </Button>
            )}
          </div>
        </div>

        <Divider
          variant={accent === 'gold' ? 'gold' : 'accent'}
          className="my-12 md:my-16"
        />

        {children ? (
          children
        ) : (
          <div className="rounded-[var(--radius-md)] border border-dashed border-[var(--color-border-strong)] bg-[var(--color-bg-dark-navy)]/60 p-8 md:p-10">
            <p className="font-mono text-xs text-[var(--color-accent-cyan)]">
              Reserved Route Container · {route.plannedPhase}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Navigation, active state indicators, dynamic document metadata, and global layout framing are active for this route. Dedicated page sections and media compositions are scheduled for {route.plannedPhase}.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
