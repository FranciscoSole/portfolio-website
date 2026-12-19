import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import type { Job } from '../src/models/experience';
import { JobTimeline } from '../src/components/experience/JobTimeline';
import { JobDetails } from '../src/components/experience/JobDetails';

const impact = { categoryId: 50, categoryOrder: 1, type: 'Impact' };
const role = { categoryId: 12, categoryOrder: 2, type: 'Ownership' };
const job: Job = {
  id: 15,
  position: 'Engineer',
  companyName: 'Example',
  description: 'Industry',
  location: 'City',
  startDate: '2024-01-01',
  endDate: null,
  technologies: [],
  highlights: [
    { ...role, id: 1, featured: true, itemInformation: 'First' },
    { ...impact, id: 2, featured: true, itemInformation: 'Second' },
    { ...role, id: 3, featured: false, itemInformation: 'Third' },
  ],
};

it('shows job context and every featured point in editorial order in the summary', () => {
  const html = renderToStaticMarkup(<JobTimeline jobs={[job]} language="ENG" />);
  expect(html).toMatch(/Industry.*City.*Show more.*First.*Second/);
  expect(html).not.toContain('Third');
  expect(html).not.toContain('<h4>');
});

it('groups the full list once per category in its own display order', () => {
  const html = renderToStaticMarkup(<JobDetails job={job} language="ENG" />);
  expect(html.match(/<h4>.*?<\/h4>/g)).toEqual(['<h4>Impact</h4>', '<h4>Ownership</h4>']);
  expect(html.match(/<li>.*?<\/li>/g)).toEqual(['<li>Second</li>', '<li>First</li>', '<li>Third</li>']);
});

it('omits the disclosure when context and highlights are already visible', () => {
  const complete = { ...job, highlights: job.highlights.filter((item) => item.featured) };
  const html = renderToStaticMarkup(<JobTimeline jobs={[complete]} language="ENG" />);
  expect(html).not.toContain('<button');
});

it('offers details for a technology-only job and renders each label once', () => {
  const entry = { technology: 'Example', category: 'Backend' };
  const technologyJob = { ...job, highlights: [], technologies: [entry, entry] };
  const summary = renderToStaticMarkup(<JobTimeline jobs={[technologyJob]} language="ESP" />);
  expect(summary).toContain('Ver más');
  const details = renderToStaticMarkup(<JobDetails job={technologyJob} language="ESP" />);
  expect(details.match(/<li>Example<\/li>/g)).toHaveLength(1);
});

it('separates categories by ID even when their translated names match', () => {
  const repeated = job.highlights.map((item) => ({ ...item, type: 'Same label' }));
  const html = renderToStaticMarkup(<JobDetails job={{ ...job, highlights: repeated }} language="ENG" />);
  expect(html.match(/<h4>Same label<\/h4>/g)).toHaveLength(2);
});
