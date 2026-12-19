import { useId, useRef, useState } from 'react';
import { Building2, MapPin, Minus, Plus } from 'lucide-react';
import type { Job } from '../../models/experience';
import { period } from '../../i18n/dates';
import type { LanguageCode } from '../../i18n/languages';
import { translations } from '../../i18n/messages';
import { Highlights, JobDetails } from './JobDetails';
import { jobSummary } from './highlights';

type JobProps = { job: Job; language: LanguageCode };

function JobEntry({ job, language }: JobProps) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const copy = translations[language];
  const { featured, hasDetails } = jobSummary(job);
  const ToggleIcon = expanded ? Minus : Plus;

  function toggle() {
    // Keep the job in view when collapsing from the end of a long entry.
    if (expanded) heading.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    setExpanded(!expanded);
  }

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
      <h3 ref={heading}>
        {job.position} <span>·</span> <strong>{job.companyName}</strong>
      </h3>
      {hasDetails && (
        <button
          type="button"
          className="job-toggle"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={toggle}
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

export function JobTimeline({ jobs, language }: { jobs: readonly Job[]; language: LanguageCode }) {
  return (
    <div className="jobs">
      {jobs.map((job) => (
        <JobEntry key={job.id} job={job} language={language} />
      ))}
    </div>
  );
}
