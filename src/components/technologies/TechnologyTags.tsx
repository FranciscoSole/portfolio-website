import type { Technology } from '../../models/technologies';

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
