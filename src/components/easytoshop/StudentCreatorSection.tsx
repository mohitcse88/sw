import { ArrowRight, Check } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import {
  EASYTOSHOP_ASSETS,
  STUDENT_CREATOR_CONTENT,
  getEasyToShopLink,
} from '@/src/constants/easytoshop';
import { useAppRouter } from '@/src/context/RouterContext';

/**
 * Section 8 — Student Creators guidance emphasizing voluntary learning,
 * originality, and guardian consent for minors.
 */
export function StudentCreatorSection() {
  const { navigate } = useAppRouter();
  const creatorLink = getEasyToShopLink('creators');

  const handleClick = () => {
    if (creatorLink.isExternal) {
      window.location.assign(creatorLink.href);
    } else {
      navigate(creatorLink.href);
    }
  };

  return (
    <section
      id="creator-participation"
      aria-label="For Student Creators"
      className="relative scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              kicker={STUDENT_CREATOR_CONTENT.kicker}
              title={STUDENT_CREATOR_CONTENT.title}
              description={STUDENT_CREATOR_CONTENT.description}
              accent="gold"
            />

            <ul className="mt-8 grid grid-cols-1 gap-3 border-t border-[var(--color-border-subtle)] pt-6 sm:grid-cols-2">
              {STUDENT_CREATOR_CONTENT.opportunities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-gold)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-[60ch] text-xs leading-relaxed text-[var(--color-text-muted)]">
              {STUDENT_CREATOR_CONTENT.safeguardNote}
            </p>

            <div className="mt-8">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={handleClick}
                className="bg-[var(--color-accent-gold)] text-[#070B12] hover:bg-[#E1BF7A]"
              >
                {STUDENT_CREATOR_CONTENT.ctaLabel}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <ImageOverlay
              src={EASYTOSHOP_ASSETS.roboticsArm}
              alt={EASYTOSHOP_ASSETS.roboticsArmAlt}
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
