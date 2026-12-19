import type { SVGProps } from 'react';
import { Board, Front } from './ServerArtwork';

type LayerEvents = Pick<SVGProps<SVGGElement>, 'onClick' | 'onPointerEnter' | 'onPointerLeave'>;

interface ServerLayerProps extends LayerEvents {
  level: number;
  selectedLevel: number | null;
  hovered: boolean;
}

export function ServerLayer({ level, selectedLevel, hovered, ...events }: ServerLayerProps) {
  const selected = level === selectedLevel;
  const highlighted = level === (selectedLevel ?? 0);
  const outline = highlighted ? '#0a41e0' : '#728fbc';
  return (
    <g
      className="server-target"
      transform={`translate(321 ${132 + level * 103})`}
      {...events}
      onMouseDown={(event) => event.preventDefault()}
    >
      {/* A fixed hit area keeps the target stable as the artwork lifts. */}
      <use href="#housing" fill="transparent" y="4" />
      <use href="#lid" fill="transparent" />
      <g className={`server${selected ? ' selected' : hovered ? ' hovered' : ''}`}>
        <use href="#housing" y="4" fill={highlighted ? '#163fba' : '#96abd1'} stroke={outline} />
        <use href="#housing" fill={highlighted ? 'url(#cobalt)' : 'url(#alloy)'} stroke={outline} />
        <use href="#rim" y="31.5" stroke={highlighted ? '#7ebaff' : '#fff'} fill="none" />
        <Front level={level} highlighted={highlighted} />
        <g transform="matrix(1 -.52 0 1 0 93.6)">
          <rect x="13" y="7" width="80" height="20" fill="url(#mesh)" color={highlighted ? '#001a8d' : '#7891b9'} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={108 + i * 7} y="15" height="4" width="4" fill={highlighted ? '#91f3ff' : 'var(--blue)'} />
          ))}
          <rect x="139" y="12" width="24" height="10" rx="2" fill={highlighted ? '#0329a9' : '#849bc1'} />
          <path d="M143 17h16" stroke="white" strokeWidth="1.5" />
        </g>
        <use href="#lid" fill={highlighted ? 'url(#glass)' : 'url(#ceramic)'} stroke={outline} strokeWidth="1.25" />
        <use href="#rim" fill="none" stroke={highlighted ? '#a9dcff' : '#fff'} strokeWidth="1.25" />
        <Board top={level === 0} highlighted={highlighted} />
      </g>
    </g>
  );
}
