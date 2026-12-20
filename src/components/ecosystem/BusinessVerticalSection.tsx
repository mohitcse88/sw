import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, ImageOverlay } from '@/src/components/ui';
import {
  ACADEMY_DETAIL,
  EASYTOSHOP_DETAIL,
  GOINJOB_DETAIL,
} from '@/src/constants/ecosystem';
import { useAppRouter } from '@/src/context/RouterContext';
import { ProductDevelopmentJourney } from './ProductDevelopmentJourney';

/**
 * Sections 4, 5, and 6 — Detailed editorial showcases for Swarnim Academy, Goinjob, and EasyToShop.
 * Each section uses an intentionally distinct visual rhythm rather than repeating identical card grids.
 */
export function BusinessVerticalSection() {
  const { navigate } = useAppRouter();

  return (
    <div className="divide-y divide-[var(--color-border-subtle)] border-t border-[var(--color-border-subtle)]">
      {/* Section 4 — Swarnim Academy */}
      <section
        aria-label="Swarnim Academy Overview"
        className="bg-[var(--color-bg-deep-space)] py-20 md:py-28"
      >
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7AD8F3]">
                {ACADEMY_DETAIL.category}
              </p>
              <h2 className="mt-3 type-section font-semibold text-[var(--color-text-primary)]">
                {ACADEMY_DETAIL.heading}
              </h2>
              <p className="mt-5 max-w-[58ch] type-body text-[var(--color-text-secondary)]">
                {ACADEMY_DETAIL.summary}
              </p>

              <div className="mt-8 border-t border-[var(--color-border-hairline)] pt-6">
                <h3 className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--color-text-muted)]">
                  Problems It Aims to Solve
                </h3>
                <ul className="mt-3.5 space-y-2 text-sm text-[var(--color-text-secondary)]">
                  {ACADEMY_DETAIL.problems.map((problem) => (
                    <li key={problem} className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-[#7AD8F3]" aria-hidden="true">
                        –
                      </span>
                      <span>{problem}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="mt-7 space-y-4 border-t border-[var(--color-border-hairline)] pt-6 text-sm">
                <div>
                  <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                    Target Audiences
                  </dt>
                  <dd className="mt-1 text-[var(--color-text-primary)]">
                    {ACADEMY_DETAIL.audiences.join(' · ')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                    Technology Focus
                  </dt>
                  <dd className="mt-1 text-[var(--color-text-secondary)]">
                    {ACADEMY_DETAIL.technologies.join(' · ')}
                  </dd>
                </div>
              </dl>

              <div className="mt-8">
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => navigate(ACADEMY_DETAIL.route)}
                >
                  {ACADEMY_DETAIL.ctaLabel}
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 space-y-8">
              <ImageOverlay
                src={ACADEMY_DETAIL.image}
                alt={ACADEMY_DETAIL.imageAlt}
                aspectRatio="4/3"
                treatment="subtle-vignette"
                zoomOnHover
              />

              {/* Working Approach */}
              <div className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#0B1421] p-6 md:p-7">
                <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                  Working Approach
                </h3>
                <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {ACADEMY_DETAIL.approach.map((step, idx) => (
                    <li key={step} className="flex items-baseline gap-2.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      <span className="font-mono text-[#7AD8F3] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-5 border-t border-[var(--color-border-hairline)] pt-4 text-xs leading-relaxed text-[var(--color-text-muted)]">
                  {ACADEMY_DETAIL.connectionNote}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Section 5 — Goinjob */}
      <section
        aria-label="Goinjob Overview"
        className="bg-[#0B1421] py-20 md:py-28"
      >
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6 order-2 lg:order-1 space-y-8">
              <ImageOverlay
                src={GOINJOB_DETAIL.image}
                alt={GOINJOB_DETAIL.imageAlt}
                aspectRatio="4/3"
                treatment="subtle-vignette"
                zoomOnHover
              />

              <div className="rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[#070B12] p-6 md:p-7">
                <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                  Working Approach
                </h3>
                <ol className="mt-4 space-y-2.5">
                  {GOINJOB_DETAIL.approach.map((step, idx) => (
                    <li key={step} className="flex items-baseline gap-3 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      <span className="font-mono text-[#79B1DC] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-5 border-t border-[var(--color-border-hairline)] pt-4 text-xs leading-relaxed text-[var(--color-text-muted)]">
                  {GOINJOB_DETAIL.disclaimer}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 order-1 lg:order-2">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#79B1DC]">
                {GOINJOB_DETAIL.category}
              </p>
              <h2 className="mt-3 type-section font-semibold text-[var(--color-text-primary)]">
                {GOINJOB_DETAIL.heading}
              </h2>
              <p className="mt-5 max-w-[58ch] type-body text-[var(--color-text-secondary)]">
                {GOINJOB_DETAIL.summary}
              </p>

              <div className="mt-8 border-t border-[var(--color-border-hairline)] pt-6">
                <h3 className="text-xs font-semibold tracking-[0.06em] uppercase text-[var(--color-text-muted)]">
                  Problems It Aims to Solve
                </h3>
                <ul className="mt-3.5 space-y-2 text-sm text-[var(--color-text-secondary)]">
                  {GOINJOB_DETAIL.problems.map((problem) => (
                    <li key={problem} className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-[#79B1DC]" aria-hidden="true">
                        –
                      </span>
                      <span>{problem}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="mt-7 space-y-4 border-t border-[var(--color-border-hairline)] pt-6 text-sm">
                <div>
                  <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                    Target Audiences
                  </dt>
                  <dd className="mt-1 text-[var(--color-text-primary)]">
                    {GOINJOB_DETAIL.audiences.join(' · ')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                    Core Services
                  </dt>
                  <dd className="mt-1 text-[var(--color-text-secondary)]">
                    {GOINJOB_DETAIL.services.join(' · ')}
                  </dd>
                </div>
              </dl>

              <p className="mt-6 text-xs leading-relaxed text-[var(--color-text-muted)]">
                {GOINJOB_DETAIL.connectionNote}
              </p>

              <div className="mt-8">
                <Button
                  variant="secondary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => navigate(GOINJOB_DETAIL.route)}
                  className="border-[#79B1DC]/45 hover:bg-[#79B1DC]/12"
                >
                  {GOINJOB_DETAIL.ctaLabel}
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Section 6 — EasyToShop */}
      <section
        aria-label="EasyToShop Overview"
        className="bg-[var(--color-bg-deep-space)] py-20 md:py-28"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D4AF67]">
                {EASYTOSHOP_DETAIL.category}
              </p>
              <h2 className="mt-3 type-section font-semibold text-[var(--color-text-primary)]">
                {EASYTOSHOP_DETAIL.heading}
              </h2>
              <p className="mt-5 max-w-[58ch] type-body text-[var(--color-text-secondary)]">
                {EASYTOSHOP_DETAIL.summary}
              </p>

              <dl className="mt-8 space-y-4 border-t border-[var(--color-border-hairline)] pt-6 text-sm">
                <div>
                  <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                    Target Audiences
                  </dt>
                  <dd className="mt-1 text-[var(--color-text-primary)]">
                    {EASYTOSHOP_DETAIL.audiences.join(' · ')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                    Potential Product Categories
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[var(--color-text-secondary)]">
                    {EASYTOSHOP_DETAIL.categories.join(' · ')}
                  </dd>
                </div>
              </dl>

              <p className="mt-6 text-xs leading-relaxed text-[var(--color-text-muted)]">
                {EASYTOSHOP_DETAIL.connectionNote}
              </p>

              <div className="mt-8">
                <Button
                  variant="secondary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() => navigate(EASYTOSHOP_DETAIL.route)}
                  className="border-[#D4AF67]/45 hover:bg-[#D4AF67]/12"
                >
                  {EASYTOSHOP_DETAIL.ctaLabel}
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <ImageOverlay
                src={EASYTOSHOP_DETAIL.image}
                alt={EASYTOSHOP_DETAIL.imageAlt}
                aspectRatio="4/3"
                treatment="subtle-vignette"
                zoomOnHover
              />
            </Reveal>
          </div>

          <ProductDevelopmentJourney />
        </Container>
      </section>
    </div>
  );
}
