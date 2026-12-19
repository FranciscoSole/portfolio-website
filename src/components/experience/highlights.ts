import type { Job } from '../../models/experience';
import { groupBy } from '../../groupBy';

export function jobSummary({ highlights, technologies }: Job) {
  const featured = highlights.filter((item) => item.featured);
  const hasDetails = featured.length < highlights.length || technologies.length > 0;
  return { featured, hasDetails };
}

export function highlightGroups(highlights: Job['highlights']) {
  return groupBy(highlights, (item) => item.categoryId)
    .map(([key, items]) => ({ key, items, name: items[0].type, order: items[0].categoryOrder }))
    .sort((a, b) => a.order - b.order);
}
