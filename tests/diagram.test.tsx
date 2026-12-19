import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { ServerDiagram } from '../src/components/diagram/ServerDiagram';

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
