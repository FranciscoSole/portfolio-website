import { useId, useState } from 'react';
import { Building2, MapPin, Minus, Plus } from 'lucide-react';
import type { Job } from '../api/contract';
import { groupBy } from '../groupBy';
import { period } from '../i18n/dates';
import type { LanguageCode } from '../i18n/languages';
import { translations } from '../i18n/messages';
import { TechnologyTags } from './TechnologyMatrix';

function Highlights({ items }: { items: Job['highlights'] }) {
  if (!items.length) return null;
  return (
    <ul className="tasks">
      {items.map(({ id, itemInformation }) => (
        <li key={id}>{itemInformation}</li>
      ))}
    </ul>
  );
}

type JobProps = { job: Job; language: LanguageCode };

export function JobDetails({ job, language }: JobProps) {
  const groups = groupBy(job.highlights, (item) => item.categoryId)
    .map(([key, items]) => ({ key, items, name: items[0].type, order: items[0].categoryOrder }))
    .sort((a, b) => a.order - b.order);

  return (
    <>
      {groups.map(({ key, name, items }) => (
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

function JobEntry({ job, language }: JobProps) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();
  const copy = translations[language];
  const featured = job.highlights.filter((item) => item.featured);
  const hasDetails = featured.length < job.highlights.length || job.technologies.length > 0;
  const ToggleIcon = expanded ? Minus : Plus;

  return (
    <article className="job">
      <div className="when">
        <span className={job.endDate ? 'dot' : 'dot current'} />
        {period(job.startDate, job.endDate, language)}
      </div>
      {(job.description || job.location) && (
        <div className="job-info">
          {job.description && (
            <span>
              <Building2 size={15} aria-hidden />
              {job.description}
            </span>
          )}
          {job.location && (
            <span>
              <MapPin size={15} aria-hidden />
              {job.location}
            </span>
          )}
        </div>
      )}
      <h3>
        {job.position} <span>·</span> <strong>{job.companyName}</strong>
      </h3>
      {hasDetails && (
        <button
          type="button"
          className="job-toggle"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((open) => !open)}
        >
          {expanded ? copy.collapse : copy.details}
          <span className="sr-only"> · {job.companyName}</span>
          <ToggleIcon size={18} aria-hidden />
        </button>
      )}
      <div className="work" id={panelId}>
        {expanded ? <JobDetails job={job} language={language} /> : <Highlights items={featured} />}
      </div>
    </article>
  );
}

export function ExpandableJobTimeline({ jobs, language }: { jobs: readonly Job[]; language: LanguageCode }) {
  return (
    <div className="jobs">
      {jobs.map((job) => (
        <JobEntry key={job.id} job={job} language={language} />
      ))}
    </div>
  );
}
