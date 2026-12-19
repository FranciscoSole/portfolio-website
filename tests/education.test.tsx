import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { StudiesTimeline } from '../src/components/education/StudiesTimeline';

const study = {
  id: 1,
  title: 'Degree',
  organizationName: 'University A',
  startDate: '2025-03-01',
  endDate: null,
  progress: 0,
  expectedEndYear: 2029,
};

it('keeps zero progress and the expected year on independent lines for mobile', () => {
  const html = renderToStaticMarkup(<StudiesTimeline language="ESP" studies={[study]} />);
  expect(html).toContain('<span>0 % completado</span>');
  expect(html).toContain('<span>Finalización prevista en 2029</span>');
});

it('hides progress after graduation', () => {
  const completed = { ...study, endDate: '2026-03-01' };
  const html = renderToStaticMarkup(<StudiesTimeline language="ENG" studies={[completed]} />);
  expect(html).not.toContain('class="progress"');
});
