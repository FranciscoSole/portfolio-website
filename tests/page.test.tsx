import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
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
