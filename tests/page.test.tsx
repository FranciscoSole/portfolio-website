import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { PageStatus } from '../src/components/page/PageStatus';
import { translations } from '../src/i18n/messages';
import type { Portfolio } from '../src/models/portfolio';
import { Chapters, pageSections } from '../src/components/page/Chapters';

const empty: Portfolio = {
  profile: { name: 'Example', role: 'Engineer', intro: 'Example' },
  layers: [],
  jobs: [],
  technologies: [],
  studies: [],
  certifications: [],
};

it('skips unavailable sections in both the page and the navigation', () => {
  expect(pageSections(undefined, 'ESP')).toEqual({ links: [], chapters: [] });
  expect(pageSections(empty, 'ENG').links).toEqual([{ id: 'home', title: 'Home' }]);
  const { links, chapters } = pageSections({
    ...empty,
    certifications: [{ id: 1, certification: 'Certificate', issuer: 'A', issueDate: '2024-01-01' }],
  }, 'ESP');
  expect(links).toEqual([{ id: 'home', title: 'Inicio' }, { id: 'education', title: 'Formación' }]);
  const html = renderToStaticMarkup(<Chapters chapters={chapters} />);
  expect(html).toContain('01 /');
  expect(html).toContain('id="education"');
  expect(html).not.toContain('class="studies"');
});

it('keeps loading accessible without adding interactive placeholders', () => {
  const html = renderToStaticMarkup(
    <PageStatus loading error={false} copy={translations.ENG} retry={() => {}} />,
  );
  expect(html).toContain('class="sr-only" role="status">Loading portfolio');
  expect(html).toContain('class="portfolio-skeleton" aria-hidden="true"');
  expect(html).not.toContain('<button');
});

it('shows a retry action instead of a placeholder when loading fails', () => {
  const html = renderToStaticMarkup(
    <PageStatus loading={false} error copy={translations.ESP} retry={() => {}} />,
  );
  expect(html).toContain('role="alert"');
  expect(html).toContain('Reintentar');
  expect(html).not.toContain('portfolio-skeleton');
});
