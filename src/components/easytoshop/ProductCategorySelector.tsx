import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState, type KeyboardEvent } from 'react';
import { MOTION_EASING } from '@/src/components/motion/motionTokens';
import { Reveal } from '@/src/components/motion/Reveal';
import { Button, Container, ImageOverlay, SectionHeading } from '@/src/components/ui';
import { PRODUCT_CATEGORIES, type ProductCategoryId } from '@/src/constants/easytoshop';
import { useReducedMotionPref } from '@/src/hooks/useReducedMotionPref';
import { cn } from '@/src/utils/cn';

interface ProductCategorySelectorProps {
  onSelectForShowcase?: (categoryId: ProductCategoryId) => void;
}

/**
 * Section 4 — Interactive technology product category selector.
 * Updates a realistic studio preview panel with zero fabricated pricing or stock data.
 */
export function ProductCategorySelector({ onSelectForShowcase }: ProductCategorySelectorProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategoryId>(PRODUCT_CATEGORIES[0].id);
  const prefersReduced = useReducedMotionPref();

  const current =
    PRODUCT_CATEGORIES.find((cat) => cat.id === activeCategory) ?? PRODUCT_CATEGORIES[0];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const nextIdx =
        event.key === 'ArrowRight'
          ? (idx + 1) % PRODUCT_CATEGORIES.length
          : (idx - 1 + PRODUCT_CATEGORIES.length) % PRODUCT_CATEGORIES.length;
      const next = PRODUCT_CATEGORIES[nextIdx];
      setActiveCategory(next.id);
      document.getElementById(`ets-cat-tab-${next.id}`)?.focus();
    }
  };

  const handleViewInGallery = () => {
    if (onSelectForShowcase) {
      onSelectForShowcase(current.id);
    }
    const showcase = document.getElementById('innovation-showcase');
    if (showcase) {
      showcase.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-label="Technology Product Categories"
      className="relative border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-deep-space)] py-20 md:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            kicker="PRODUCT DOMAINS"
            title="Discover the technology of tomorrow."
            description="EasyToShop focuses on original engineering creations across six specialized technology categories rather than general consumer merchandise."
            accent="gold"
          />
        </Reveal>

        {/* Scroll-safe horizontal category strip on small screens */}
        <div
          role="tablist"
          aria-label="Technology product categories"
          className="mt-10 flex gap-2 overflow-x-auto pb-2 border-b border-[var(--color-border-subtle)]"
        >
          {PRODUCT_CATEGORIES.map((category, idx) => {
            const isSelected = category.id === activeCategory;
            return (
              <button
                key={category.id}
                id={`ets-cat-tab-${category.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`ets-cat-panel-${category.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveCategory(category.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={cn(
                  'relative cursor-pointer whitespace-nowrap shrink-0 px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:shadow-[var(--shadow-focus-cyan)]',
                  isSelected
                    ? 'text-[var(--color-accent-gold)]'
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                )}
              >
                <span>{category.shortLabel}</span>
                {isSelected && (
                  <motion.span
                    layoutId="ets-category-underline"
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-[var(--color-accent-gold)]"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Dynamic Category Showcase Panel */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              id={`ets-cat-panel-${current.id}`}
              role="tabpanel"
              aria-labelledby={`ets-cat-tab-${current.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: prefersReduced ? 0 : 0.34, ease: MOTION_EASING.smooth }}
              className="grid grid-cols-1 items-center gap-10 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-bg-dark-navy)]/75 p-6 md:p-10 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-7">
                <ImageOverlay
                  src={current.image}
                  alt={current.imageAlt}
                  aspectRatio="16/9"
                  treatment="subtle-vignette"
                />
              </div>

              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-cyan)]">
                  Category Focus
                </p>
                <h3 className="mt-3 type-subheading font-medium text-[var(--color-text-primary)]">
                  {current.label}
                </h3>
                <p className="mt-3 type-body text-[var(--color-text-secondary)]">
                  {current.description}
                </p>

                <ul className="mt-6 border-t border-[var(--color-border-subtle)]">
                  {current.examples.map((example) => (
                    <li
                      key={example}
                      className="flex items-center gap-3 border-b border-[var(--color-border-subtle)] py-3 text-sm text-[var(--color-text-secondary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent-gold)]"
                      />
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Button
                    variant="secondary"
                    size="md"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                    onClick={handleViewInGallery}
                  >
                    Filter Showcase by {current.shortLabel}
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
