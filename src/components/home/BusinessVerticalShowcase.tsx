import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, Divider, ImageOverlay } from '@/src/components/ui';
import { HOME_ASSETS } from '@/src/constants/home';
import { useAppRouter } from '@/src/context/RouterContext';

/**
 * Section 5 — Three Business Verticals
 * Distinct alternating editorial showcases for Swarnim Academy, Goinjob, and EasyToShop.
 */
export function BusinessVerticalShowcase() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-label="Swarnim Inotecs business verticals"
      className="border-t border-[var(--color-border-hairline)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container className="space-y-20 md:space-y-28">
        {/* Vertical 1 — Swarnim Academy */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[var(--color-accent-cyan)]">
              Technology Education
            </p>
            <h2 className="mt-3 type-section font-semibold text-[var(--color-text-primary)]">
              Creating tomorrow&apos;s innovators.
            </h2>
            <p className="mt-5 max-w-[58ch] type-body text-[var(--color-text-secondary)]">
              Swarnim Academy provides technology learning opportunities for students in Classes 6–12 through online and offline learning.
            </p>

            <dl className="mt-7 space-y-4 border-t border-[var(--color-border-hairline)] pt-6 text-sm">
              <div>
                <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                  Target Audiences
                </dt>
                <dd className="mt-1 text-[var(--color-text-primary)]">
                  Students · Parents · Schools · Educational institutions
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                  Technology Areas
                </dt>
                <dd className="mt-1 leading-relaxed text-[var(--color-text-secondary)]">
                  Coding · Software development · AI · Robotics · Electronics · IoT · Drones · Practical engineering
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <Button
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => navigate('/academy')}
              >
                Explore Swarnim Academy
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 order-1 lg:order-2">
            <ImageOverlay
              src={HOME_ASSETS.academyLab}
              alt="Indian school students collaborating on a wheeled robotics kit, electronic circuits, and coding laptops inside a modern laboratory"
              aspectRatio="4/3"
              treatment="subtle-vignette"
              zoomOnHover
            />
          </Reveal>
        </div>

        <Divider />

        {/* Vertical 2 — Goinjob (Alternating Image Left) */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <ImageOverlay
              src={HOME_ASSETS.goinjobWorkspace}
              alt="Software engineers and a technical hiring lead collaborating inside a modern dark glass workspace at twilight"
              aspectRatio="4/3"
              treatment="subtle-vignette"
              zoomOnHover
            />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[var(--color-accent-gold)]">
              Employment & Careers
            </p>
            <h2 className="mt-3 type-section font-semibold text-[var(--color-text-primary)]">
              Connecting talent with opportunity.
            </h2>
            <p className="mt-5 max-w-[58ch] type-body text-[var(--color-text-secondary)]">
              Goinjob connects job seekers with relevant employment opportunities and helps businesses discover suitable talent.
            </p>

            <dl className="mt-7 space-y-4 border-t border-[var(--color-border-hairline)] pt-6 text-sm">
              <div>
                <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                  Target Audiences
                </dt>
                <dd className="mt-1 text-[var(--color-text-primary)]">
                  Job seekers · Professionals · Employers · Recruiters · Local businesses
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                  Ecosystem Role
                </dt>
                <dd className="mt-1 leading-relaxed text-[var(--color-text-secondary)]">
                  Links developing technical capabilities with meaningful career discovery and organizational hiring needs.
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <Button
                variant="secondary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => navigate('/goinjob')}
                className="border-[var(--color-accent-gold-border)] hover:bg-[var(--color-accent-gold-muted)]"
              >
                Explore Goinjob
              </Button>
            </div>
          </Reveal>
        </div>

        <Divider />

        {/* Vertical 3 — EasyToShop */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[var(--color-accent-amber)]">
              Innovation Marketplace
            </p>
            <h2 className="mt-3 type-section font-semibold text-[var(--color-text-primary)]">
              Where ideas become products.
            </h2>
            <p className="mt-5 max-w-[58ch] type-body text-[var(--color-text-secondary)]">
              EasyToShop is an innovation marketplace concept for original technology products created by students, innovators, and technology companies.
            </p>

            <dl className="mt-7 space-y-4 border-t border-[var(--color-border-hairline)] pt-6 text-sm">
              <div>
                <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                  Potential Product Categories
                </dt>
                <dd className="mt-1 leading-relaxed text-[var(--color-text-primary)]">
                  Robots · RC cars · Electronic devices · IoT products · Engineering tools · Automation systems · Hardware prototypes · Original technology innovations
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--color-text-muted)]">
                  Idea-to-Product Pathway
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-[var(--color-text-muted)]">
                  Participation is subject to appropriate safety, quality, ownership, consent, and commercial review.
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <Button
                variant="secondary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={() => navigate('/easytoshop')}
                className="border-[var(--color-accent-amber-border)] hover:bg-[var(--color-accent-amber-muted)]"
              >
                Explore EasyToShop
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 order-1 lg:order-2">
            <ImageOverlay
              src={HOME_ASSETS.easyToShopShowcase}
              alt="Curated showcase of hardware prototypes including an autonomous rover, carbon-fiber RC chassis, IoT sensor module, and circuit board"
              aspectRatio="4/3"
              treatment="subtle-vignette"
              zoomOnHover
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
