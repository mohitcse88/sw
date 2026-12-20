import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import {
  ALL_DEVELOPMENT_STATUSES,
  INNOVATION_ITEMS,
  PRODUCT_CATEGORIES,
  type DevelopmentStatus,
  type InnovationItem,
  type ProductCategoryId,
} from '@/src/constants/easytoshop';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { ProductPreview } from './ProductPreview';

interface InnovationShowcaseProps {
  selectedCategory: ProductCategoryId | 'all';
  onCategoryChange: (value: ProductCategoryId | 'all') => void;
}

/**
 * Section 5 — Filterable innovation gallery with clearly labeled illustrative concepts,
 * typed development statuses, empty states, reset controls, and editorial detail previews.
 */
export function InnovationShowcase({
  selectedCategory,
  onCategoryChange,
}: InnovationShowcaseProps) {
  const [selectedStatus, setSelectedStatus] = useState<DevelopmentStatus | 'all'>('all');
  const [activeItem, setActiveItem] = useState<InnovationItem | null>(null);
  const prefersReduced = useReducedMotionPref();

  const filteredItems = useMemo(() => {
    return INNOVATION_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
      return matchesCategory && matchesStatus;
    });
  }, [selectedCategory, selectedStatus]);

  const hasActiveFilters = selectedCategory !== 'all' || selectedStatus !== 'all';

  const handleReset = () => {
    onCategoryChange('all');
    setSelectedStatus('all');
  };

  return (
    <section
      id="innovation-showcase"
      aria-label="Original Product Showcase"
      className="relative scroll-mt-[var(--header-height)] border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker="INNOVATION SHOWCASE"
            title="Built by creators. Designed for possibility."
            description="A structured preview of how original technology creations can be categorized by domain and development maturity. No live products, prices, or purchasable inventory are listed here."
            accent="gold"
          />
        </Reveal>

        {/* Functional Category & Status Filters */}
        <div className="mt-10 flex flex-col gap-4 border-y border-[var(--color-border-subtle)] py-5 md:flex-row md:items-end md:justify-between">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:flex md:items-end md:gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                Technology Category
              </span>
              <select
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value as ProductCategoryId | 'all')}
                className="min-h-[42px] min-w-[210px] rounded-[var(--radius-xs)] border border-[var(--color-border-strong)] bg-[var(--color-bg-deep-space)] px-3 text-sm text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]"
              >
                <option value="all">All Categories</option>
                {PRODUCT_CATEGORIES.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                Development Status
              </span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as DevelopmentStatus | 'all')}
                className="min-h-[42px] min-w-[210px] rounded-[var(--radius-xs)] border border-[var(--color-border-strong)] bg-[var(--color-bg-deep-space)] px-3 text-sm text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]"
              >
                <option value="all">All Statuses</option>
                {ALL_DEVELOPMENT_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex items-center justify-between gap-4 md:justify-end">
            <p className="font-mono text-xs tabular-nums text-[var(--color-text-muted)]">
              {filteredItems.length} {filteredItems.length === 1 ? 'concept' : 'concepts'} shown
            </p>
            {hasActiveFilters && (
              <Button
                variant="minimal"
                size="sm"
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                onClick={handleReset}
              >
                Reset Filters
              </Button>
            )}
          </div>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-[var(--color-text-muted)]">
          All items currently displayed are illustrative concepts demonstrating potential marketplace categories—none are approved for commercial sale.
        </p>

        {/* Filtered Product Cards or Thoughtful Empty State */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            {filteredItems.length > 0 ? (
              <motion.div
                key={`${selectedCategory}-${selectedStatus}`}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: prefersReduced ? 0 : 0.28, ease: MOTION_EASING.smooth }}
                className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                {filteredItems.map((item) => (
                  <article
                    key={item.id}
                    className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] transition-colors duration-[var(--duration-micro)] hover:border-[#D4AF67]/45"
                  >
                    <ImageOverlay
                      src={item.image}
                      alt={item.imageAlt}
                      aspectRatio="4/3"
                      treatment="cinematic-bottom"
                      zoomOnHover
                      className="rounded-none border-x-0 border-t-0"
                    />

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-[11px] font-medium tracking-[0.06em] text-[var(--color-accent-gold)]">
                          {item.categoryLabel} · {item.status}
                        </p>
                        <h3 className="mt-2.5 text-lg font-medium tracking-[-0.015em] text-[var(--color-text-primary)]">
                          {item.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                          {item.shortPurpose}
                        </p>
                        <p className="mt-3 text-xs text-[var(--color-text-muted)]">
                          {item.creatorAttribution}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border-subtle)] pt-4">
                        <span className="text-[11px] uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                          {item.isIllustrative ? 'Illustrative Only' : item.status}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveItem(item)}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-accent-gold)] focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]"
                        >
                          <span>View Details</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty-state"
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: prefersReduced ? 0 : 0.25 }}
                className="flex flex-col items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] px-6 py-16 text-center"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-gold)]">
                  No Matching Items
                </p>
                <h3 className="mt-3 text-xl font-medium text-[var(--color-text-primary)]">
                  {selectedStatus === 'Approved Product' || selectedStatus === 'Available for Purchase'
                    ? 'No approved commercial products are published yet.'
                    : 'No illustrative concepts match these filters.'}
                </h3>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {selectedStatus === 'Approved Product' || selectedStatus === 'Available for Purchase'
                    ? 'This corporate showcase displays illustrative concepts only. Live commercial listings will appear once review policies and operational systems are in place.'
                    : 'Try selecting another category or clearing your filters to view all illustrative technology concepts.'}
                </p>
                <div className="mt-6">
                  <Button variant="secondary" size="md" onClick={handleReset}>
                    Show All Illustrative Concepts
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Container>

      <ProductPreview item={activeItem} onClose={() => setActiveItem(null)} />
    </section>
  );
}
