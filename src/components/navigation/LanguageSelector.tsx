import { ChevronDown, Globe2 } from 'lucide-react';
import { languageSettings, type LanguageCode } from '../../i18n/languages';
import { translations } from '../../i18n/messages';
import type { LanguageOption } from '../../models/languages';
import { PreferenceMenu } from './PreferenceMenu';

interface LanguageSelectorProps {
  languages: readonly LanguageOption[];
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
}

export function LanguageSelector({ languages, language, setLanguage }: LanguageSelectorProps) {
  if (languages.length < 2) return null;

  const options = languages.map(({ code, language: label }) => {
    const lang = languageSettings[code].html;
    return { value: code, label, lang, icon: lang.toUpperCase() };
  });

  return (
    <PreferenceMenu
      label={translations[language].language}
      options={options}
      value={language}
      onChange={setLanguage}
    >
      <Globe2 size={17} aria-hidden />
      {languageSettings[language].html.toUpperCase()}
      <ChevronDown size={14} className="chevron" aria-hidden />
    </PreferenceMenu>
  );
}
