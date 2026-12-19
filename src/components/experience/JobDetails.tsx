import type { Job } from '../../models/experience';
import type { LanguageCode } from '../../i18n/languages';
import { translations } from '../../i18n/messages';
import { TechnologyTags } from '../technologies/TechnologyTags';
import { highlightGroups } from './highlights';

export function Highlights({ items }: { items: Job['highlights'] }) {
  if (!items.length) return null;
  return (
    <ul className="tasks">
      {items.map(({ id, itemInformation }) => (
        <li key={id}>{itemInformation}</li>
      ))}
    </ul>
  );
}

export function JobDetails({ job, language }: { job: Job; language: LanguageCode }) {
  return (
    <>
      {highlightGroups(job.highlights).map(({ key, name, items }) => (
        <div key={key}>
          <h4>{name}</h4>
          <Highlights items={items} />
        </div>
      ))}
      {job.technologies.length > 0 && (
        <div>
          <h4>{translations[language].technologies}</h4>
          <TechnologyTags items={job.technologies} />
        </div>
      )}
    </>
  );
}
