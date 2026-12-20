import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/src/components/motion/Reveal';
import { Container } from '@/src/components/ui';
import {
  INQUIRY_CATEGORIES,
  getInquiryCategoryById,
  type InquiryCategoryId,
} from '@/src/constants/contact';
import { useAppRouter } from '@/src/context/RouterContext';
import { cn } from '@/src/utils/cn';

interface InquiryCategorySelectorProps {
  selectedCategory: InquiryCategoryId;
  onSelectCategory: (categoryId: InquiryCategoryId) => void;
}

export function InquiryCategorySelector({
  selectedCategory,
  onSelectCategory,
}: InquiryCategorySelectorProps) {
  const { navigate } = useAppRouter();
  const active = getInquiryCategoryById(selectedCategory);

  return (
    <section
      id="select-purpose"
      aria-labelledby="select-purpose-heading"
      className="border-t border-[var(--color-border-subtle)] bg-[#070B14] py-20 sm:py-24"
    >
      <Container>
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
            Purpose Selection
          </p>
          <h2
            id="select-purpose-heading"
            className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-balance text-[var(--color-text-primary)] sm:text-4xl"
          >
            How would you like to connect?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
            Choose the category that best matches your inquiry so the form below adapts to your
            context.
          </p>
        </Reveal>

        <div
          role="radiogroup"
          aria-label="Inquiry category"
          className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {INQUIRY_CATEGORIES.map((category) => {
            const isSelected = category.id === selectedCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectCategory(category.id)}
                className={cn(
                  'group flex h-full flex-col justify-between rounded-[var(--radius-md)] border p-5 text-left transition-colors duration-[var(--duration-micro)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-cyan)]',
                  isSelected
                    ? 'border-[var(--color-accent-cyan-border)] bg-[var(--color-accent-cyan-muted)]'
                    : 'border-[var(--color-border-subtle)] bg-[#050912] hover:border-[var(--color-border-strong)] hover:bg-[#0B1220]'
                )}
              >
                <div>
                  <p
                    className={cn(
                      'font-display text-sm font-semibold leading-snug',
                      isSelected
                        ? 'text-[var(--color-accent-cyan)]'
                        : 'text-[var(--color-text-primary)]'
                    )}
                  >
                    {category.label}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    {category.description}
                  </p>
                </div>
                <span className="mt-4 text-[11px] font-medium text-[var(--color-text-muted)]">
                  {isSelected ? 'Selected' : 'Select pathway'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected category guidance strip */}
        <div
          aria-live="polite"
          className="mt-6 flex flex-col justify-between gap-4 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-[#050912] px-5 py-4 sm:flex-row sm:items-center"
        >
          <p className="text-sm text-[var(--color-text-secondary)]">
            <span className="font-semibold text-[var(--color-text-primary)]">{active.label}:</span>{' '}
            {active.contextGuidance}
          </p>
          <button
            type="button"
            onClick={() => navigate(active.relatedRoute)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-medium text-[var(--color-accent-cyan)] transition-opacity hover:opacity-80 cursor-pointer"
          >
            {active.relatedLabel}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </section>
  );
}
