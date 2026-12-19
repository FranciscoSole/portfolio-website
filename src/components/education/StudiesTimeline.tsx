import type { Study } from '../../models/education';
import { period } from '../../i18n/dates';
import type { LanguageCode } from '../../i18n/languages';
import { translations } from '../../i18n/messages';

function StudyProgress({ study, language }: { study: Study; language: LanguageCode }) {
  const { endDate, progress, expectedEndYear } = study;
  if (endDate || (progress == null && expectedEndYear == null)) return null;
  const copy = translations[language];
  return (
    <p className="progress">
      {progress != null && (
        <span>
          {progress}{copy.progress}
        </span>
      )}
      {expectedEndYear != null && (
        <span>
          {copy.graduation} {expectedEndYear}
        </span>
      )}
    </p>
  );
}

export function StudiesTimeline({ studies, language }: { studies: readonly Study[]; language: LanguageCode }) {
  if (!studies.length) return null;
  return (
    <div className="studies">
      {studies.map((study) => (
        <article key={study.id}>
          <div className="when">{period(study.startDate, study.endDate, language)}</div>
          <div>
            <h3>{study.title}</h3>
            <p>{study.organizationName}</p>
            <StudyProgress study={study} language={language} />
          </div>
        </article>
      ))}
    </div>
  );
}
