import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { BackgroundLight, Button, Container, Divider } from '@/src/components/ui';
import { STRATEGIC_FOCUS_AREAS } from '@/src/constants/home';
import { useAppRouter } from '@/src/context/RouterContext';

/**
 * Section 10 — Mission & Vision
 * Contrasting editorial typography presenting Mission, Vision, and strategic focus areas
 * without invented milestones, investment amounts, or deadlines.
 */
export function MissionVisionSection() {
  const { navigate } = useAppRouter();

  return (
    <section
      aria-labelledby="mission-vision-heading"
      className="relative overflow-hidden border-t border-[var(--color-border-hairline)] bg-[#0B1421] py-20 md:py-28"
    >
      <BackgroundLight tone="gold" position="top-left" />
      <BackgroundLight tone="cyan" position="bottom-right" />

      <Container className="relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Mission */}
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-accent-cyan)]">
              Our Mission
            </p>
            <h2
              id="mission-vision-heading"
              className="mt-4 type-subheading font-medium leading-[1.35] text-[var(--color-text-primary)]"
            >
              To make practical technology learning accessible, help people develop future-ready skills, and connect innovation with meaningful opportunities.
            </h2>
          </Reveal>

          {/* Vision */}
          <Reveal delay={0.1} className="lg:col-span-6 lg:border-l lg:border-[var(--color-border-subtle)] lg:pl-12">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--color-accent-gold)]">
              Our Vision
            </p>
            <p className="mt-4 type-subheading font-medium leading-[1.35] text-[var(--color-text-primary)]">
              To build a connected technology ecosystem that empowers future creators, engineers, innovators, professionals, and entrepreneurs.
            </p>
          </Reveal>
        </div>

        <Divider variant="gold" className="my-14" />

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex-1">
            <p className="text-xs font-medium tracking-[0.06em] text-[var(--color-text-muted)]">
              Strategic Focus Areas
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3 text-sm text-[var(--color-text-secondary)]">
              {STRATEGIC_FOCUS_AREAS.map((area, idx) => (
                <li key={area} className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-[var(--color-accent-gold)] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <Button
            variant="secondary"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => navigate('/vision')}
            className="self-start lg:self-end shrink-0"
          >
            Discover Our Vision
          </Button>
        </div>
      </Container>
    </section>
  );
}
