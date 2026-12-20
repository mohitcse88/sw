import { HERO_SLIDES } from '@/src/constants/heroSlides';
import { HeroCarousel } from './HeroCarousel';

/**
 * Full-screen cinematic homepage hero section for Swarnim Inotecs.
 */
export function CinematicHero() {
  return (
    <section aria-label="Swarnim Inotecs Hero Showcase" className="relative w-full">
      <HeroCarousel slides={HERO_SLIDES} />
    </section>
  );
}
