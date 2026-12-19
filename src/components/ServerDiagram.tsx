import { useEffect, useRef, useState } from 'react';

import type { Layer } from '../api/contract';
import { DrawingTools, CircuitBoard, Front, Board } from './ServerArtwork';

interface ServerProps {
  level: number;
  selected: boolean;
  hovered: boolean;
  onHover: (level: number | null) => void;
  onSelect: () => void;
}

function Server({ level, selected, hovered, onHover, onSelect }: ServerProps) {
  const top = level === 0;
  const outline = top ? '#0a41e0' : '#728fbc';
  return (
    <g
      className="server-target"
      transform={`translate(321 ${132 + level * 103})`}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') onHover(level);
      }}
      onPointerLeave={() => onHover(null)}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onSelect}
    >
      {/* A fixed hit area keeps the target stable as the artwork lifts. */}
      <use href="#housing" fill="transparent" y="4" />
      <use href="#lid" fill="transparent" />
      <g className={`server${selected ? ' selected' : hovered ? ' hovered' : ''}`}>
        <use href="#housing" y="4" fill={top ? '#163fba' : '#96abd1'} stroke={outline} />
        <use href="#housing" fill={top ? 'url(#cobalt)' : 'url(#alloy)'} stroke={outline} />
        <use href="#rim" y="31.5" stroke={top ? '#7ebaff' : '#fff'} fill="none" />
        <Front level={level} />
        <g transform="matrix(1 -.52 0 1 0 93.6)">
          <rect x="13" y="7" width="80" height="20" fill="url(#mesh)" color={top ? '#001a8d' : '#7891b9'} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={108 + i * 7} y="15" height="4" width="4" fill={top ? '#91f3ff' : '#285cff'} />
          ))}
          <rect x="139" y="12" width="24" height="10" rx="2" fill={top ? '#0329a9' : '#849bc1'} />
          <path d="M143 17h16" stroke="white" strokeWidth="1.5" />
        </g>
        <use href="#lid" fill={top ? 'url(#glass)' : 'url(#ceramic)'} stroke={outline} strokeWidth="1.25" />
        <use href="#rim" fill="none" stroke={top ? '#a9dcff' : '#fff'} strokeWidth="1.25" />
        <Board top={top} />
      </g>
    </g>
  );
}

export function ServerDiagram({ layers, label }: { layers: readonly Layer[]; label: string }) {
  const [selected, setSelected] = useState<number | null>(null);
  const diagram = useRef<HTMLElement>(null);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const [hovered, setHovered] = useState<number | null>(null);

  // The SVG and its label share a single keyboard control per layer.
  function toggle(index: number) {
    buttons.current[index]?.focus({ preventScroll: true });
    setSelected((current) => (current === index ? null : index));
  }

  useEffect(() => {
    if (selected === null) return;
    const outside = (event: PointerEvent) => {
      if (!diagram.current?.contains(event.target as Node)) setSelected(null);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [selected]);

  return (
    <figure
      className={layers.length ? 'diagram' : 'diagram static'}
      ref={diagram}
      aria-label={label}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setSelected(null);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setSelected(null);
      }}
    >
      <div className="diagram-face">
        <svg viewBox="0 0 640 520" aria-hidden="true">
          <DrawingTools />
          <CircuitBoard />
          {[2, 1, 0].map((level) => (
            <Server
              key={level}
              level={level}
              selected={selected === level}
              hovered={hovered === level}
              onHover={setHovered}
              onSelect={() => toggle(level)}
            />
          ))}
          {layers.length > 0 && (
            <g pointerEvents="none" fill="none" stroke="#396ffc" strokeWidth="1.2">
              <path d="M435 118l46 -46h52M209 293l-68 -68H95M452 386l31 31h50" />
              <g fill="#245bff" stroke="white" strokeWidth="1.6">
                <circle cx="435" cy="118" r="4.8" />
                <circle cx="209" cy="293" r="4.8" />
                <circle cx="452" cy="386" r="4.8" />
              </g>
            </g>
          )}
        </svg>
        {layers.map(({ label }, index) => (
          <div key={index} className={`callout layer-${index}`}>
            <button
              type="button"
              aria-expanded={selected === index}
              aria-controls="layer-info"
              ref={(element) => {
                buttons.current[index] = element;
              }}
              className={hovered === index ? 'hovered' : ''}
              onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') setHovered(index);
              }}
              onPointerLeave={() => setHovered(null)}
              onClick={() => toggle(index)}
            >
              {label} <span aria-hidden="true">{selected === index ? '−' : '+'}</span>
            </button>
          </div>
        ))}
      </div>
      <div id="layer-info" className={`layer-detail detail-${selected}`} aria-live="polite">
        {selected !== null && layers[selected] && (
          <>
            <strong>{layers[selected].title}</strong>
            <p>{layers[selected].description}</p>
          </>
        )}
      </div>
    </figure>
  );
}
