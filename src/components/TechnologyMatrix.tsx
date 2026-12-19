import type { Technology } from '../api/contract';
import { groupBy } from '../groupBy';

export function TechnologyTags({ items }: { items: readonly Technology[] }) {
  if (!items.length) return null;
  const names = new Set(items.map((item) => item.technology));
  return (
    <ul className="tags">
      {[...names].map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}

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
