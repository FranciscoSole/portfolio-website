// Axonometric projection. A 180 × 180 plane projects to 360 × 187.2.
const plane = 'matrix(1 .52 -1 .52 0 -93.6)';
const row = (length: number) => Array.from({ length }, (_, i) => i);

export function DrawingTools() {
  return (
    <defs>
      <pattern id="mesh" width="4" height="4" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.15" fill="currentColor" />
      </pattern>
      <pattern id="iso" width="84" height="43.68" patternUnits="userSpaceOnUse">
        <path d="M0 0 84 43.68 M0 43.68 84 0" fill="none" stroke="#7191be" strokeWidth=".65" />
      </pattern>
      <radialGradient id="fade">
        <stop offset=".3" stopColor="white" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </radialGradient>
      <mask id="blueprint">
        <ellipse cx="322" cy="260" rx="385" ry="267" fill="url(#fade)" />
      </mask>
      <linearGradient id="ceramic" x1="0" y1="0" x2=".9" y2="1">
        <stop stopColor="light-dark(#e2e9f5, #283d62)" />
        <stop offset=".57" stopColor="light-dark(#fff, #293b5a)" />
        <stop offset="1" stopColor="light-dark(#f1f5fd, #172744)" />
      </linearGradient>
      <linearGradient id="alloy">
        <stop stopColor="light-dark(#dae3f4, #2e4569)" />
        <stop offset=".02" stopColor="light-dark(#fff, #293b5a)" />
        <stop offset=".48" stopColor="light-dark(#edf2fc, #283a56)" />
        <stop offset=".5" stopColor="light-dark(#e1e9f9, #233555)" />
        <stop offset=".53" stopColor="light-dark(#b6c7e2, #132238)" />
        <stop offset=".96" stopColor="light-dark(#dbe5f5, #1f304e)" />
        <stop offset="1" stopColor="light-dark(#c8d4e9, #2b3c60)" />
      </linearGradient>
      <linearGradient id="glass" x1=".1" y1="1" x2="1" y2=".05">
        <stop stopColor="#588fff" />
        <stop offset=".42" stopColor="#2563ff" />
        <stop offset="1" stopColor="#063cef" />
      </linearGradient>
      <linearGradient id="cobalt">
        <stop stopColor="#0b42e7" />
        <stop offset=".03" stopColor="#3274ff" />
        <stop offset=".46" stopColor="#1251ff" />
        <stop offset=".495" stopColor="#3678ff" />
        <stop offset=".517" stopColor="#0537cf" />
        <stop offset=".98" stopColor="#002dc3" />
        <stop offset="1" stopColor="#0039dc" />
      </linearGradient>
      <linearGradient id="shade" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#133c87" stopOpacity=".42" />
        <stop offset="1" stopColor="#6489db" stopOpacity=".1" />
      </linearGradient>
      <filter id="soft" x="-40%" y="-80%" width="180%" height="260%">
        <feGaussianBlur stdDeviation="12" />
      </filter>
      <path
        id="lid"
        d="M-174 -3 Q-180 0 -174 3 L-6 90.48 Q0 93.6 6 90.48 L174 3 Q180 0 174 -3 L6 -90.48 Q0 -93.6 -6 -90.48 Z"
      />
      <path id="rim" d="M-177 0 Q-177 1.5 -174 3 L-6 90.48 Q0 93.6 6 90.48 L174 3 Q177 1.5 177 0" />
      <path
        id="housing"
        d="M-177 0 V34 Q-177 35.5 -174 37 L-6 124.48 Q0 127.6 6 124.48 L174 37 Q177 35.5 177 34 V0"
      />
    </defs>
  );
}

const traces = [
  'M217 150 133 106.3H91L37 78.2',
  'M197 161 125 123.6H68',
  'M167 191 98 155H58L23 137',
  'M403 131 519 71H561L601 50',
  'M450 151 573 87H618',
  'M463 234 524 202H570L620 176',
  'M440 266 527 221H606',
  'M468 283 533 249H576L632 278',
  'M467 337 568 284H615',
  'M467 363 546 322H589L628 342',
  'M450 390 549 441H602',
  'M414 409 518 463H565',
  'M236 402 118 464H74',
  'M206 390 104 443H49',
  'M196 369 119 409H68L16 382',
  'M171 348 101 385H71L28 362',
  'M194 304 70 368',
  'M175 282 92 325H23',
  'M182 214 107 253H62L23 233',
];

export function CircuitBoard() {
  return (
    <>
      <rect x="-50" y="0" width="750" height="520" fill="url(#iso)" mask="url(#blueprint)" opacity=".58" />
      <g stroke="light-dark(#a3b9e1, #426194)" strokeWidth=".85" fill="none">
        {traces.map((d, i) => (
          <g key={d}>
            <path d={d} />
            {i % 3 === 1 && (
              <path d={d} pathLength="100" className="signal" style={{ animationDelay: -i * 0.8 + 's' }} />
            )}
          </g>
        ))}
      </g>
      {[
        [68, 124],
        [58, 155],
        [561, 71],
        [573, 87],
        [606, 221],
        [576, 249],
        [589, 322],
        [602, 441],
        [518, 463],
        [118, 464],
        [68, 409],
        [70, 368],
        [92, 325],
        [62, 253],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i % 3 ? 3 : 3.8}
          stroke="#5084fb"
          strokeWidth="1.25"
          fill={i % 3 ? 'var(--paper)' : '#2663ff'}
        />
      ))}
      <g stroke="light-dark(#8eabdf, #5378ae)">
        {[
          [124, 57],
          [454, 41],
          [623, 126],
          [563, 370],
          [413, 480],
          [187, 474],
          [48, 302],
          [20, 195],
          [287, 31],
        ].map(([x, y]) => (
          <path key={x} d={`M${x - 5} ${y}h10m-5 -5v10`} />
        ))}
      </g>
      <g transform="translate(321 391)" fill="#5c80cd" opacity=".28" filter="url(#soft)">
        <use href="#lid" />
      </g>
      <g stroke="light-dark(#7096d5, #3b5481)" fill="none" strokeDasharray="4 5">
        <path d="M144 98V401M498 101V403M321 27V496" />
        <use href="#lid" x="321" y="385" />
      </g>
    </>
  );
}

export function Board({ top, highlighted }: { top: boolean; highlighted: boolean }) {
  const trace = highlighted ? '#acd0ff' : 'light-dark(#92a9d2, #5d79a7)';
  return (
    <g transform={plane}>
      <rect
        x="5"
        y="5"
        width="170"
        height="170"
        rx="5"
        fill="none"
        stroke={highlighted ? '#91c6ff' : 'var(--board-line)'}
        strokeWidth=".9"
      />
      {[
        [12, 12],
        [168, 12],
        [12, 168],
        [168, 168],
      ].map(([x, y]) => (
        <g
          key={x + '-' + y}
          transform={`translate(${x} ${y})`}
          fill={highlighted ? '#1b51e7' : 'var(--surface)'}
          stroke={highlighted ? '#afdcff' : '#839abd'}
        >
          <circle r="3.3" />
          <path d="M-1.6 0h3.2" />
        </g>
      ))}
      {top ? (
        <>
          <g fill="none" stroke={trace} strokeWidth=".85" opacity=".8">
            <path d="M6 34h18l10 -10h37l6 -6h46M6 40h20l10 -10h37l6 -6h20M174 133h-21l-15 15h-33l-13 13H50M174 140h-17l-14 14h-31l-13 13" />
            <circle cx="123" cy="18" r="2.2" />
            <circle cx="99" cy="24" r="2.2" />
            <circle cx="50" cy="161" r="2.2" />
            <path d="M17 98V77l13 -13V51M23 103V81l13 -13V55M155 76v20l-11 11v15M161 72v26l-11 11v11" />
          </g>
          {row(11).map((i) => (
            <path
              key={i}
              d={`M${14 + i * 3.8} 152l10 -10 M${118 + i * 3.8} 38l10 -10`}
              stroke={trace}
              strokeWidth="1.6"
            />
          ))}
          <path
            d="m55 65 25 25-25 25m35 -1h37"
            fill="none"
            stroke={highlighted ? '#043be4' : 'var(--edge)'}
            strokeWidth="11"
            transform="translate(1 3)"
          />
          <path
            d="m55 65 25 25-25 25m35 -1h37"
            fill="none"
            stroke={highlighted ? 'white' : 'light-dark(#728fbc, #95afd9)'}
            strokeWidth="11"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <>
          <g stroke={trace} fill="none" strokeWidth="1">
            {row(6).map((i) => (
              <path key={i} d={`M${22 + i * 5} 5v86l14 14v60M${156 - i * 4} 10v82l-16 16v58`} />
            ))}
          </g>
          {row(4).map((i) => (
            <g key={i} transform={`translate(${27 + i * 34} 130)`}>
              <rect width="24" height="31" rx="2" stroke={trace} fill={highlighted ? '#174be1' : 'light-dark(#ebf1ff, #223553)'} />
              {row(5).map((k) => (
                <path key={k} d={`M4 ${4 + k * 4}h16`} stroke={trace} />
              ))}
            </g>
          ))}
          <rect x="10" y="7" width="160" height="162" rx="16" fill="url(#shade)" filter="url(#soft)" />
        </>
      )}
    </g>
  );
}

export function Front({ level, highlighted }: { level: number; highlighted: boolean }) {
  const ink = highlighted ? '#a0cbff' : '#7087ab';
  const dark = highlighted ? '#062dab' : 'light-dark(#607caa, #112039)';
  const light = highlighted ? '#fff' : 'var(--blue)';
  return (
    <g transform="matrix(1 .52 0 1 -180 0)">
      <g stroke={ink} fill="none">
        <rect x="13" y="7" width="61" height="20" rx="3" />
        <path d="M21 20v-6m5 6v-6m5 6v-6" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="62" cy="17" r="5" />
      </g>
      <circle cx="62" cy="17" r="2.7" className="led" fill={light} />
      {level === 2
        ? row(3).map((i) => (
            <g key={i} transform={`translate(${83 + i * 29} 8)`}>
              <rect width="24" height="18" rx="2" stroke={ink} fill={highlighted ? '#386cff' : 'light-dark(#c4d2eb, #345280)'} />
              <rect x="3" y="3" width="18" height="10" rx="1" fill={dark} />
              <path d="M4 15h4m1 0h4" stroke={light} strokeWidth="1.5" />
            </g>
          ))
        : row(17).map((i) => <rect key={i} x={88 + i * 4.7} y="9" width="2.6" height="16" rx="1.3" fill={dark} />)}
      <path d="M42 17h9" stroke={light} strokeWidth="2" />
    </g>
  );
}

export function LayerGuides() {
  return (
    <g pointerEvents="none" fill="none" stroke="light-dark(#396ffc, #79a8ff)" strokeWidth="1.2">
      <path d="M435 118l46 -46h52M209 293l-68 -68H95M452 386l31 31h50" />
      <g fill="#245bff" stroke="white" strokeWidth="1.6">
        <circle cx="435" cy="118" r="4.8" />
        <circle cx="209" cy="293" r="4.8" />
        <circle cx="452" cy="386" r="4.8" />
      </g>
    </g>
  );
}
