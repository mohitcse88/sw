import { ArrowDown } from 'lucide-react';
import { ParallaxFrame } from '@/src/components/motion/ParallaxFrame';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import { GOINJOB_ASSETS, GOINJOB_INTRO_CONTENT } from '@/src/constants/goinjob';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';

/**
 * Section 2 — Editorial introduction establishing Goinjob's purpose within Swarnim Inotecs.
 */
export function GoinjobIntroduction() {
  const prefersReduced = useReducedMotionPref();

  const handleDiscover = () => {
    const el = document.getElementById('employment-audiences');
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-label="About Goinjob"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              kicker={GOINJOB_INTRO_CONTENT.kicker}
              title={GOINJOB_INTRO_CONTENT.title}
              accent="cyan"
            />

            <div className="mt-6 space-y-4 text-[var(--color-text-secondary)]">
              {GOINJOB_INTRO_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index} className="type-body max-w-[60ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 border-t border-[var(--color-border-subtle)]">
              {GOINJOB_INTRO_CONTENT.highlights.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 gap-1 border-b border-[var(--color-border-subtle)] py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <p className="text-sm font-medium text-[var(--color-text-primary)] sm:col-span-4">
                    {item.label}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:col-span-8">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button
                variant="secondary"
                size="md"
                rightIcon={<ArrowDown className="h-4 w-4" />}
                onClick={handleDiscover}
              >
                {GOINJOB_INTRO_CONTENT.ctaLabel}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <ParallaxFrame offsetPx={18}>
              <ImageOverlay
                src={GOINJOB_ASSETS.introWorkspace}
                alt={GOINJOB_ASSETS.introWorkspaceAlt}
                aspectRatio="4/3"
                treatment="subtle-vignette"
                zoomOnHover
              />
            </ParallaxFrame>
            <p className="mt-3 text-xs text-[var(--color-text-muted)]">
              Collaborative workplace perspective reflecting Goinjob&rsquo;s focus on practical employment connections.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
