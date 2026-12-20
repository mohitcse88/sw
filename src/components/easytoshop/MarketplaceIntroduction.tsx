import { ParallaxFrame } from '@/src/components/motion/ParallaxFrame';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import { EASYTOSHOP_ASSETS, EASYTOSHOP_INTRO_CONTENT } from '@/src/constants/easytoshop';

/**
 * Section 2 — Editorial introduction contrasting an exposed engineering prototype
 * with a refined product concept enclosure.
 */
export function MarketplaceIntroduction() {
  return (
    <section
      aria-label="About EasyToShop Marketplace"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              kicker={EASYTOSHOP_INTRO_CONTENT.kicker}
              title={EASYTOSHOP_INTRO_CONTENT.title}
              accent="gold"
            />

            <div className="mt-6 space-y-4 text-[var(--color-text-secondary)]">
              {EASYTOSHOP_INTRO_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index} className="type-body max-w-[60ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 border-t border-[var(--color-border-subtle)]">
              {EASYTOSHOP_INTRO_CONTENT.comparisonLabels.map((item, idx) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 gap-1.5 border-b border-[var(--color-border-subtle)] py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <p className="flex items-center gap-2.5 text-sm font-medium text-[var(--color-text-primary)] sm:col-span-5">
                    <span className="font-mono text-xs tabular-nums text-[var(--color-accent-gold)]">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:col-span-7">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[var(--color-text-muted)]">
              {EASYTOSHOP_INTRO_CONTENT.note}
            </p>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <ParallaxFrame offsetPx={16}>
              <ImageOverlay
                src={EASYTOSHOP_ASSETS.prototypeVsProduct}
                alt={EASYTOSHOP_ASSETS.prototypeVsProductAlt}
                aspectRatio="4/3"
                treatment="subtle-vignette"
                zoomOnHover
              />
            </ParallaxFrame>
            <div className="mt-3 flex items-center justify-between gap-4 text-xs text-[var(--color-text-muted)]">
              <span>Left: Working prototype assembly</span>
              <span>Right: Refined product concept</span>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
