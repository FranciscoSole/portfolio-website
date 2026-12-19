import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import type { Job } from '../src/api/contract';
import { ExpandableJobTimeline, JobDetails } from '../src/components/ExpandableJobTimeline';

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
  const html = renderToStaticMarkup(<ExpandableJobTimeline jobs={[job]} language="ENG" />);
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
  const html = renderToStaticMarkup(<ExpandableJobTimeline jobs={[complete]} language="ENG" />);
  expect(html).not.toContain('<button');
});
