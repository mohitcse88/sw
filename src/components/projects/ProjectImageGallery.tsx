import { Expand } from 'lucide-react';
import { useState } from 'react';
import { Modal } from '@/src/components/ui';
import type { ProjectGalleryImage } from '@/src/types/projects';

interface ProjectImageGalleryProps {
  images: readonly ProjectGalleryImage[];
  projectTitle: string;
}

export function ProjectImageGallery({ images, projectTitle }: ProjectImageGalleryProps) {
  const [activeImage, setActiveImage] = useState<ProjectGalleryImage | null>(null);

  if (images.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image) => (
          <figure
            key={image.src}
            className="group overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]"
          >
            <button
              type="button"
              onClick={() => setActiveImage(image)}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-[#070B12] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-cyan)]"
              aria-label={`Enlarge visual: ${image.caption}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span
                aria-hidden="true"
                className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-xs)] border border-white/15 bg-[#04070D]/80 text-[var(--color-text-primary)] opacity-0 transition-opacity group-hover:opacity-100"
              >
                <Expand className="h-3.5 w-3.5" />
              </span>
            </button>
            <figcaption className="border-t border-[var(--color-border-subtle)] px-4 py-3 text-xs leading-relaxed text-[var(--color-text-secondary)]">
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <Modal
        open={Boolean(activeImage)}
        onClose={() => setActiveImage(null)}
        title={projectTitle}
        description={activeImage?.caption}
        maxWidth="xl"
      >
        {activeImage && (
          <div className="overflow-hidden rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[#070B12]">
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              referrerPolicy="no-referrer"
              className="max-h-[65vh] w-full object-contain"
            />
          </div>
        )}
      </Modal>
    </>
  );
}
