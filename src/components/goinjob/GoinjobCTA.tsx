import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, SectionHeading } from '@/src/components/ui';
import { GOINJOB_CTA_CONTENT, getGoinjobPlatformLink } from '@/src/constants/goinjob';
import { useAppRouter } from '@/src/context/RouterContext';

/**
 * Section 13 — Dual-audience closing CTA inviting job seekers, employers, or ecosystem visitors.
 */
export function GoinjobCTA() {
  const { navigate } = useAppRouter();
  const seekerLink = getGoinjobPlatformLink('careers');
  const employerLink = getGoinjobPlatformLink('employers');

  const handleLink = (link: { href: string; isExternal: boolean }) => {
    if (link.isExternal) {
      window.location.assign(link.href);
    } else {
      navigate(link.href);
    }
  };

  return (
    <section
      aria-label="Connect with Goinjob"
      className="relative overflow-hidden bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 50% 100%, rgba(121, 177, 220, 0.14), transparent 70%)',
        }}
      />

      <Container narrow className="relative z-10">
        <Reveal className="rounded-[var(--radius-md)] border border-[#79B1DC]/30 bg-[var(--color-bg-dark-navy)]/85 px-6 py-12 text-center md:px-12 md:py-16">
          <SectionHeading
            kicker={GOINJOB_CTA_CONTENT.kicker}
            title={GOINJOB_CTA_CONTENT.title}
            description={GOINJOB_CTA_CONTENT.description}
            align="center"
            accent="cyan"
          />

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button
              variant="primary"
              size="lg"
              rightIcon={
                seekerLink.isExternal ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )
              }
              onClick={() => handleLink(seekerLink)}
              className="justify-center"
            >
              {GOINJOB_CTA_CONTENT.seekerCta}
            </Button>

            <Button
              variant="secondary"
              size="lg"
              rightIcon={
                employerLink.isExternal ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )
              }
              onClick={() => handleLink(employerLink)}
              className="justify-center"
            >
              {GOINJOB_CTA_CONTENT.employerCta}
            </Button>
          </div>

          <div className="mt-8 border-t border-[var(--color-border-subtle)] pt-6">
            <button
              type="button"
              onClick={() => navigate(GOINJOB_CTA_CONTENT.backLinkHref)}
              className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{GOINJOB_CTA_CONTENT.backLinkLabel}</span>
            </button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
