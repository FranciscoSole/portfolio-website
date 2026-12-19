import { useCallback, useEffect, useId, useRef, useState, type PointerEvent } from 'react';
import type { Layer } from '../../models/profile';
import { useDismiss } from '../../hooks/useDismiss';
import { CircuitBoard, DrawingTools, LayerGuides } from './ServerArtwork';
import { ServerLayer } from './ServerLayer';

// Paint the lower surfaces first so the upper lids stay clickable.
const levels = [2, 1, 0] as const;

export function ServerDiagram({ layers, label }: { layers: readonly Layer[]; label: string }) {
  const visible = layers.length === levels.length ? layers : [];
  const panelId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const diagram = useDismiss<HTMLElement>(selected !== null, close);
  const detail = selected === null ? undefined : visible[selected];

  useEffect(() => {
    if (detail) panel.current?.scrollIntoView({ block: 'nearest' });
  }, [detail]);

  function layerEvents(index: number) {
    if (!visible.length) return {};
    return {
      onPointerEnter(event: PointerEvent) {
        if (event.pointerType !== 'touch') setHovered(index);
      },
      onPointerLeave: () => setHovered(null),
      onClick() {
        buttons.current[index]?.focus({ preventScroll: true });
        setSelected((current) => (current === index ? null : index));
      },
    };
  }

  return (
    <figure className={visible.length ? 'diagram' : 'diagram static'} {...diagram} aria-label={label}>
      <div className="diagram-face">
        <svg viewBox="0 0 640 520" aria-hidden="true">
          <DrawingTools />
          <CircuitBoard />
          {levels.map((level) => (
            <ServerLayer
              key={level}
              level={level}
              selectedLevel={detail ? selected : null}
              hovered={hovered === level}
              {...layerEvents(level)}
            />
          ))}
          {visible.length > 0 && <LayerGuides />}
        </svg>
        {visible.map(({ label }, index) => (
          <div key={index} className={`callout layer-${index}`}>
            <button
              type="button"
              aria-expanded={selected === index}
              aria-controls={panelId}
              ref={(element) => {
                buttons.current[index] = element;
              }}
              className={hovered === index ? 'hovered' : ''}
              {...layerEvents(index)}
            >
              {label} <span aria-hidden="true">{selected === index ? '−' : '+'}</span>
            </button>
          </div>
        ))}
      </div>
      <div ref={panel} id={panelId} className={`layer-detail detail-${selected}`} aria-live="polite">
        {detail && (
          <>
            <strong>{detail.title}</strong>
            <p>{detail.description}</p>
          </>
        )}
      </div>
    </figure>
  );
}
