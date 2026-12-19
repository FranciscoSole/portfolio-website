import type { ReactNode } from 'react';
import type { Portfolio } from '../../models/portfolio';
import type { LanguageCode } from '../../i18n/languages';
import { translations } from '../../i18n/messages';
import { CertificatesGrid } from '../education/CertificatesGrid';
import { StudiesTimeline } from '../education/StudiesTimeline';
import { JobTimeline } from '../experience/JobTimeline';
import { TechnologyMatrix } from '../technologies/TechnologyMatrix';

interface Chapter {
  id: string;
  title: string;
  body: ReactNode;
}

export function pageSections(data: Portfolio | undefined, language: LanguageCode) {
  if (!data) return { links: [], chapters: [] };
  const copy = translations[language];
  const chapters: Chapter[] = [];

  if (data.jobs.length) {
    chapters.push({
      id: 'experience',
      title: copy.experience,
      body: <JobTimeline jobs={data.jobs} language={language} />,
    });
  }
  if (data.technologies.length) {
    chapters.push({
      id: 'stack',
      title: copy.stack,
      body: <TechnologyMatrix technologies={data.technologies} />,
    });
  }
  if (data.studies.length || data.certifications.length) {
    chapters.push({
      id: 'education',
      title: copy.education,
      body: (
        <>
          <StudiesTimeline studies={data.studies} language={language} />
          <CertificatesGrid certifications={data.certifications} language={language} />
        </>
      ),
    });
  }

  const links = [{ id: 'home', title: copy.home }, ...chapters.map(({ id, title }) => ({ id, title }))];
  return { links, chapters };
}

export function Chapters({ chapters }: { chapters: readonly Chapter[] }) {
  return chapters.map(({ id, title, body }, index) => (
    <section key={id} className="chapter" id={id} aria-labelledby={id + '-title'}>
      <div className="wrap">
        <h2 id={id + '-title'} className="chapter-title">
          <span aria-hidden="true">{String(index + 1).padStart(2, '0')} /</span>
          {title}
        </h2>
        {body}
      </div>
    </section>
  ));
}
