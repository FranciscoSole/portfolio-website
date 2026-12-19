import { useEffect } from 'react';
import type { Profile } from '../models/profile';
import { languageSettings, type LanguageCode } from '../i18n/languages';

export function useDocumentMetadata(language: LanguageCode, profile?: Profile) {
  useEffect(() => {
    document.documentElement.lang = languageSettings[language].html;
    document.title = profile ? `${profile.name} — ${profile.role}` : 'Portfolio';
    document.querySelector('meta[name="description"]')?.setAttribute('content', profile?.intro ?? '');
  }, [language, profile]);
}
