import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import type { LanguageCode } from '../src/i18n/languages';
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

function renderCertificates(count: number, language: LanguageCode) {
  const certificates = Array.from({ length: count }, (_, id) => ({
    id,
    certification: 'Course ' + (id + 1),
    issuer: 'Organization A',
    issueDate: '2025-01-01',
  }));
  return renderToStaticMarkup(<CertificatesGrid certifications={certificates} language={language} />);
}

it('omits the section when empty and the toggle when every certificate fits', () => {
  expect(renderCertificates(0, 'ESP')).toBe('');
  const preview = renderCertificates(3, 'ENG');
  expect(preview).toContain('Course 3');
  expect(preview).not.toContain('<button');
});

it('places the collapsed control after the preview and associates it with the list', () => {
  const html = renderCertificates(4, 'ENG');
  const [preview, control] = html.split('<button');
  expect(preview).toContain('Course 3');
  expect(html).not.toContain('Course 4');
  expect(control).toContain('aria-expanded="false"');
  expect(control).toContain('Show 1 more');
  const listId = control.match(/aria-controls="([^"]+)"/)?.[1];
  expect(preview).toContain(`id="${listId}"`);
});

it('counts only the hidden certificates in the selected language', () => {
  expect(renderCertificates(7, 'ESP')).toContain('Ver 4 más');
  expect(renderCertificates(9, 'ENG')).toContain('Show 6 more');
});
