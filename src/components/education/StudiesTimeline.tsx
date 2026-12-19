import type { Study } from '../../models/education';
import { period } from '../../i18n/dates';
import type { LanguageCode } from '../../i18n/languages';
import { translations } from '../../i18n/messages';

function progressLabel(study: Study, language: LanguageCode) {
  if (study.endDate) return '';
  const copy = translations[language];
  return [
    study.progress != null && `${study.progress}${copy.progress}`,
    study.expectedEndYear && `${copy.graduation} ${study.expectedEndYear}`,
  ]
    .filter(Boolean)
    .join(' · ');
}

export function StudiesTimeline({ studies, language }: { studies: readonly Study[]; language: LanguageCode }) {
  if (!studies.length) return null;
  return (
    <div className="studies">
      {studies.map((study) => {
        const progress = progressLabel(study, language);
        return (
          <article key={study.id}>
            <div className="when">{period(study.startDate, study.endDate, language)}</div>
            <div>
              <h3>{study.title}</h3>
              <p>{study.organizationName}</p>
              {progress && <p className="progress">{progress}</p>}
            </div>
          </article>
        );
      })}
    </div>
  );
}
