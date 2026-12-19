import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { StudiesTimeline } from '../src/components/education/StudiesTimeline';
import { CertificatesGrid } from '../src/components/education/CertificatesGrid';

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

it('offers the remaining certificates only when the list exceeds its preview', () => {
  const certificates = Array.from({ length: 4 }, (_, id) => ({
    id, certification: 'Course ' + id, issuer: 'Organization A', issueDate: '2025-01-01',
  }));
  const render = (count: number) =>
    renderToStaticMarkup(<CertificatesGrid certifications={certificates.slice(0, count)} language="ENG" />);
  expect(render(3)).not.toContain('<details');
  const [preview, more] = render(4).split('<details');
  expect(preview).not.toContain('Course 3');
  expect(more).toContain('See all certifications (4)');
  expect(more).toContain('Course 3');
});
