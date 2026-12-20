import { Html } from '@react-three/drei';
import type { StudioComponentSpec } from '@/src/types/studio';

interface ComponentHotspotsProps {
  components: readonly StudioComponentSpec[];
  selectedComponentId: string | null;
  exploded: number;
  visible: boolean;
  onSelect: (id: string) => void;
}

/**
 * Interactive 3D-anchored component hotspots rendered with solid crisp HTML pins
 * (zero CSS backdrop-filter over WebGL). Tracks exploded component offsets cleanly.
 */
export function ComponentHotspots({
  components,
  selectedComponentId,
  exploded,
  visible,
  onSelect,
}: ComponentHotspotsProps) {
  if (!visible) return null;

  return (
    <>
      {components.map((comp, idx) => {
        const isActive = comp.id === selectedComponentId;
        const ox = comp.explodeOffset?.[0] ?? 0;
        const oy = comp.explodeOffset?.[1] ?? 0;
        const oz = comp.explodeOffset?.[2] ?? 0;

        const position: [number, number, number] = [
          comp.anchor[0] + ox * exploded,
          comp.anchor[1] + oy * exploded,
          comp.anchor[2] + oz * exploded,
        ];

        return (
          <Html
            key={comp.id}
            position={position}
            center
            zIndexRange={[10, 0]}
            style={{ pointerEvents: 'auto' }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(comp.id);
              }}
              aria-label={`Inspect ${comp.name}`}
              aria-pressed={isActive}
              title={comp.name}
              style={{
                width: isActive ? '30px' : '26px',
                height: isActive ? '30px' : '26px',
                borderRadius: '9999px',
                border: isActive ? '2px solid #F5F7FA' : '1.5px solid rgba(122,216,243,0.85)',
                backgroundColor: isActive ? '#7AD8F3' : 'rgba(7,11,18,0.9)',
                color: isActive ? '#070B12' : '#F5F7FA',
                fontFamily: '"IBM Plex Mono", monospace',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                lineHeight: 1,
                transition: 'transform 160ms ease, background-color 160ms ease',
              }}
            >
              {idx + 1}
            </button>
          </Html>
        );
      })}
    </>
  );
}
