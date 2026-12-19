import { CertificatesGrid } from './components/CertificatesGrid';
import { ExpandableJobTimeline } from './components/ExpandableJobTimeline';
import { LanguageSelector } from './components/navigation/LanguageSelector';
import { Navigation } from './components/navigation/Navigation';
import { Contact } from './components/profile/Contact';
import { Intro } from './components/profile/Intro';
import { contactFor } from './components/profile/links';
import { StudiesTimeline } from './components/StudiesTimeline';
import { TechnologyMatrix } from './components/TechnologyMatrix';
import { translations } from './i18n/messages';
import { useDocumentMetadata } from './hooks/useDocumentMetadata';
import { usePortfolio } from './hooks/usePortfolio';

export function App() {
  const { language, languages, setLanguage, data, error, retry } = usePortfolio();
  const copy = translations[language];
  const profile = data?.profile;
  useDocumentMetadata(language, profile);
  const contact = profile ? contactFor(profile) : null;

  const chapters = data
    ? [
        {
          id: 'experience',
          title: copy.experience,
          count: data.jobs.length,
          body: <ExpandableJobTimeline jobs={data.jobs} language={language} />,
        },
        {
          id: 'stack',
          title: copy.stack,
          count: data.technologies.length,
          body: <TechnologyMatrix technologies={data.technologies} />,
        },
        {
          id: 'education',
          title: copy.education,
          count: data.studies.length + data.certifications.length,
          body: (
            <>
              <StudiesTimeline studies={data.studies} language={language} />
              <CertificatesGrid certifications={data.certifications} language={language} />
            </>
          ),
        },
      ].filter((section) => section.count > 0)
    : [];

  const links = profile ? [{ id: 'home', title: copy.home }, ...chapters] : chapters;

  return (
    <>
      <a className="skip" href="#content">
        {copy.skip}
      </a>
      <Navigation
        copy={copy}
        languageSelector={
          <LanguageSelector language={language} languages={languages} setLanguage={setLanguage} />
        }
        sections={links}
        name={profile?.name ?? 'Portfolio'}
        hasContact={Boolean(contact)}
      />
      <main id="content" tabIndex={-1} aria-busy={!data && !error}>
        {data && profile && <Intro profile={profile} copy={copy} layers={data.layers} links={contact?.links} />}
        {chapters.map(({ id, title, body }, index) => (
          <section key={id} className="chapter" id={id} aria-labelledby={id + '-title'}>
            <div className="wrap">
              <h2 id={id + '-title'} className="chapter-title">
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')} /</span>
                {title}
              </h2>
              {body}
            </div>
          </section>
        ))}
        {error ? (
          <div role="alert" className="offline">
            {copy.error}{' '}
            <button type="button" onClick={() => void retry()}>
              {copy.retry}
            </button>
          </div>
        ) : (
          !data && (
            <p className="page-state" role="status">
              {copy.loading}
            </p>
          )
        )}
      </main>
      {profile && contact && <Contact name={profile.name} contact={contact} copy={copy} />}
    </>
  );
}
