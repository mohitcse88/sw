import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container } from '@/src/components/ui';
import { SOFTWARE_HARDWARE_TRACKS } from '@/src/constants/projects';
import { useAppRouter } from '@/src/context/RouterContext';
import type { ProjectCategory } from '@/src/types/projects';

export function SoftwareHardwareSplit() {
  const { navigate } = useAppRouter();

  const handleFilterTrack = (category: Exclude<ProjectCategory, 'All Projects'>) => {
    const params = new URLSearchParams();
    params.set('category', category);
    navigate(`/projects?${params.toString()}#project-gallery`, { replace: true });
    window.requestAnimationFrame(() => {
      document.getElementById('project-gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <section
      aria-labelledby="software-hardware-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 sm:py-28"
    >
      <Container>
        <Reveal className="mb-12 max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-[var(--color-accent-cyan)] uppercase">
            Two Interconnected Disciplines
          </p>
          <h2
            id="software-hardware-heading"
            className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-4xl"
          >
            Digital ideas. Physical creations.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
            Software shapes logic and human interfaces; hardware turns that logic into sensing,
            movement, and real-world interaction.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SOFTWARE_HARDWARE_TRACKS.map((track, index) => (
            <Reveal key={track.id} delay={index * 0.08}>
              <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)]">
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--color-border-subtle)] bg-[#070B12]">
                  <img
                    src={track.image}
                    alt={track.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-bg-deep-space)]/80 via-transparent to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <p className="text-[11px] font-medium tracking-[0.18em] text-[var(--color-accent-cyan)] uppercase">
                    {track.eyebrow}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--color-text-primary)]">
                    {track.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {track.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-2 border-t border-[var(--color-border-subtle)] pt-5 text-xs text-[var(--color-text-secondary)] sm:grid-cols-2">
                    {track.focusAreas.map((area) => (
                      <li key={area} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent-cyan)]"
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 pt-2">
                    <Button
                      variant="secondary"
                      size="md"
                      rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                      onClick={() => handleFilterTrack(track.filterCategory)}
                    >
                      {track.ctaLabel}
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
