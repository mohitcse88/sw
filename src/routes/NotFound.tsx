import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BackgroundLight, Button, Container, Divider, SectionHeading } from '@/src/components/ui';
import { useAppRouter } from '@/src/context/RouterContext';
import { useDocumentTitle } from '@/src/hooks/useDocumentTitle';

export function NotFound() {
  const { location, navigate } = useAppRouter();

  useDocumentTitle({
    title: 'Page Not Found — Swarnim Inotecs',
    description: 'The requested Swarnim Inotecs route could not be found.',
  });

  return (
    <section className="relative flex flex-1 items-center overflow-hidden bg-[var(--color-bg-deep-space)] py-20 md:py-28">
      <BackgroundLight tone="amber" position="top-right" />
      <Container narrow className="relative">
        <SectionHeading
          kicker={`404 · Unrecognized Route (${location.pathname})`}
          title="Page not found"
          description="The page you requested does not exist in the Swarnim Inotecs route architecture."
          accent="amber"
          level="h1"
        />

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Button
            variant="primary"
            size="md"
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => navigate('/')}
          >
            Return to Homepage
          </Button>
          <Button
            variant="secondary"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => navigate('/ecosystem')}
          >
            Explore Ecosystem
          </Button>
        </div>

        <Divider className="my-12" />

        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--color-text-secondary)]">
          {[
            { label: 'About Us', to: '/about' },
            { label: 'Innovation', to: '/innovation' },
            { label: 'Projects', to: '/projects' },
            { label: 'Vision', to: '/vision' },
            { label: 'Careers', to: '/careers' },
            { label: 'Contact', to: '/contact' },
          ].map((link) => (
            <a
              key={link.to}
              href={link.to}
              onClick={(e) => {
                e.preventDefault();
                navigate(link.to);
              }}
              className="transition-colors hover:text-[var(--color-accent-cyan)]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
