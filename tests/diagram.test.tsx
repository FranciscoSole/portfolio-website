import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { ServerDiagram } from '../src/components/diagram/ServerDiagram';
import { ServerLayer } from '../src/components/diagram/ServerLayer';

const layer = { label: 'Service', title: 'Example', description: 'Example' };

it('keeps the illustration static without a complete set of labels', () => {
  for (const count of [0, 1, 2, 4]) {
    const html = renderToStaticMarkup(<ServerDiagram label="Layers" layers={Array(count).fill(layer)} />);
    expect(html.match(/class="server-target"/g)).toHaveLength(3);
    expect(html).not.toContain('<button');
    expect(html).toContain('class="diagram static"');
  }
});

it('associates each layer button with the same accessible detail panel', () => {
  const html = renderToStaticMarkup(<ServerDiagram label="Layers" layers={[layer, layer, layer]} />);
  const controls = [...html.matchAll(/aria-controls="([^"]+)"/g)].map((match) => match[1]);
  expect(controls).toHaveLength(3);
  expect(new Set(controls).size).toBe(1);
  expect(html).toContain(`id="${controls[0]}" class="layer-detail`);
});

it.each([null, 0, 1, 2])('colors only the active layer for selection %s', (selectedLevel) => {
  for (const level of [0, 1, 2]) {
    const html = renderToStaticMarkup(
      <ServerLayer level={level} selectedLevel={selectedLevel} hovered={false} />,
    );
    const highlighted = level === (selectedLevel ?? 0);
    expect(html.includes('fill="url(#cobalt)"')).toBe(highlighted);
    expect(html.includes('fill="url(#glass)"')).toBe(highlighted);
    expect(html.includes('class="server selected"')).toBe(level === selectedLevel);
  }
});
