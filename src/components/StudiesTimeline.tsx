import type { Study } from '../api/contract';
import { period, translations, type LanguageCode } from '../i18n';

function progressLabel(study: Study, language: LanguageCode) {
  if (study.endDate) return '';
  const copy = translations[language];
  return [
    study.progress != null && `${study.progress}${language === 'ESP' ? ' ' : ''}${copy.progress}`,
    study.expectedEndYear && `${copy.graduation} ${study.expectedEndYear}`,
  ]
    .filter(Boolean)
    .join(' · ');
}

export function StudiesTimeline({ studies, language }: { studies: readonly Study[]; language: LanguageCode }) {
  return (
    <div className="studies">
      {studies.map((study) => {
        const progress = progressLabel(study, language);
        return (
          <article key={study.organizationName + study.title + study.startDate}>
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
