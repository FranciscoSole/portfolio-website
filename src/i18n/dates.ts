import { languageSettings, type LanguageCode } from './languages';
import { translations } from './messages';

export function formatMonth(value: string | null, language: LanguageCode) {
  if (!value) return '';
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return value;
  return date
    .toLocaleDateString(languageSettings[language].locale, {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    })
    .replace('.', '')
    .replace(' de ', ' ');
}

export function period(start: string | null, end: string | null, language: LanguageCode) {
  if (!start && !end) return '';
  return [formatMonth(start, language), end ? formatMonth(end, language) : translations[language].present]
    .filter(Boolean)
    .join(' — ');
}
