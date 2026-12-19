import { ChevronDown, Globe2 } from 'lucide-react';
import type { LanguageOption } from '../../models/languages';
import { isLanguageCode, languageSettings, type LanguageCode } from '../../i18n/languages';
import { translations } from '../../i18n/messages';

interface LanguageSelectorProps {
  languages: readonly LanguageOption[];
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
}

export function LanguageSelector({ languages, language, setLanguage }: LanguageSelectorProps) {
  if (languages.length < 2) return null;
  return (
    <label className="language">
      <Globe2 size={17} aria-hidden />
      <span aria-hidden>{languageSettings[language].html.toUpperCase()}</span>
      <ChevronDown size={14} aria-hidden />
      <select
        value={language}
        aria-label={translations[language].language}
        onChange={(e) => {
          if (isLanguageCode(e.target.value)) setLanguage(e.target.value);
        }}
      >
        {languages.map((item) => (
          <option key={item.code} value={item.code}>
            {item.language}
          </option>
        ))}
      </select>
    </label>
  );
}
