import { Container } from '@/src/components/ui';

interface GridOverlayProps {
  visible: boolean;
}

/**
 * Optional fixed 12-column responsive layout guide overlay used to inspect
 * column alignment and gutter consistency across breakpoints.
 */
export function GridOverlay({ visible }: GridOverlayProps) {
  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <Container className="h-full">
        <div className="grid h-full grid-cols-4 gap-4 md:grid-cols-6 lg:grid-cols-12 lg:gap-6">
          {Array.from({ length: 12 }).map((_, index) => (
            <div
              key={index}
              className={
                index >= 6
                  ? 'hidden lg:block h-full bg-[#7AD8F3]/[0.045] border-x border-[#7AD8F3]/[0.12]'
                  : index >= 4
                    ? 'hidden md:block h-full bg-[#7AD8F3]/[0.045] border-x border-[#7AD8F3]/[0.12]'
                    : 'h-full bg-[#7AD8F3]/[0.045] border-x border-[#7AD8F3]/[0.12]'
              }
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
