import { LanguageSelector } from './components/navigation/LanguageSelector';
import { Navigation } from './components/navigation/Navigation';
import { Chapters, pageSections } from './components/page/Chapters';
import { PageStatus } from './components/page/PageStatus';
import { Contact } from './components/profile/Contact';
import { Intro } from './components/profile/Intro';
import { firstJobStart } from './components/profile/experience';
import { profileLinks } from './components/profile/links';
import { useDocumentMetadata } from './hooks/useDocumentMetadata';
import { usePortfolio } from './hooks/usePortfolio';
import { translations } from './i18n/messages';

export function App() {
  const { language, languages, setLanguage, data, switchingLanguage, error, retry } = usePortfolio();
  useDocumentMetadata(language, data?.profile);

  const copy = translations[language];
  const { socials, contact } = profileLinks(data?.profile);
  const { links, chapters } = pageSections(data, language);
  const loading = !data && !error;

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
        name={data?.profile.name ?? 'Portfolio'}
        loading={loading}
        hasContact={Boolean(contact)}
      />
      <main id="content" tabIndex={-1} aria-busy={loading || switchingLanguage}>
        {data && (
          <Intro
            profile={data.profile}
            copy={copy}
            layers={data.layers}
            links={socials}
            experienceSince={firstJobStart(data.jobs)}
          />
        )}
        <Chapters chapters={chapters} />
        <PageStatus loading={loading} error={error} retry={retry} copy={copy} />
      </main>
      {data && contact && <Contact name={data.profile.name} contact={contact} copy={copy} />}
    </>
  );
}
