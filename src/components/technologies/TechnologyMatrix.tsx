import type { Technology } from '../../models/technologies';
import { groupBy } from '../../groupBy';
import { TechnologyTags } from './TechnologyTags';

export function TechnologyMatrix({ technologies }: { technologies: readonly Technology[] }) {
  const groups = groupBy(technologies, (item) => item.category);
  return (
    <div className="matrix">
      {groups.map(([category, items]) => (
        <div className="category" key={category}>
          <h3>{category}</h3>
          <TechnologyTags items={items} />
        </div>
      ))}
    </div>
  );
}
