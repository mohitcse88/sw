import { ArrowRight } from 'lucide-react';
import { Button, ImageOverlay, Modal } from '@/src/components/ui';
import { getEasyToShopLink, type InnovationItem } from '@/src/constants/easytoshop';
import { useAppRouter } from '@/src/context/RouterContext';

interface ProductPreviewProps {
  item: InnovationItem | null;
  onClose: () => void;
}

/**
 * Detailed editorial preview dialog for an innovation item.
 * Strictly avoids cart controls, pricing, ratings, or purchase commitments.
 */
export function ProductPreview({ item, onClose }: ProductPreviewProps) {
  const { navigate } = useAppRouter();
  const inquiryLink = getEasyToShopLink('partnerships');

  const handleInquire = () => {
    onClose();
    if (inquiryLink.isExternal) {
      window.location.assign(inquiryLink.href);
    } else {
      navigate(inquiryLink.href);
    }
  };

  return (
    <Modal
      open={Boolean(item)}
      onClose={onClose}
      title={item?.name ?? 'Innovation Preview'}
      description={
        item
          ? `${item.categoryLabel} · ${item.status}${item.isIllustrative ? ' · Illustrative Concept' : ''}`
          : undefined
      }
      maxWidth="xl"
    >
      {item && (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <ImageOverlay
              src={item.image}
              alt={item.imageAlt}
              aspectRatio="4/3"
              treatment="subtle-vignette"
            />
            <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-muted)]">
              {item.reviewNote}
            </p>
          </div>

          <div className="flex flex-col justify-between md:col-span-6">
            <div className="space-y-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-gold)]">
                  Purpose & Overview
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {item.fullDescription}
                </p>
              </div>

              <div className="border-t border-[var(--color-border-subtle)] pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                  Key Focus Areas
                </p>
                <ul className="mt-2.5 space-y-2">
                  {item.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-2.5 text-sm text-[var(--color-text-secondary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent-cyan)]"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[var(--color-border-subtle)] pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                  Attribution
                </p>
                <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                  {item.creatorAttribution}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--color-border-subtle)] pt-5">
              <Button
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                onClick={handleInquire}
                className="bg-[var(--color-accent-gold)] text-[#070B12] hover:bg-[#E1BF7A]"
              >
                Inquire About This Domain
              </Button>
              <Button variant="secondary" size="md" onClick={onClose}>
                Close Preview
              </Button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
