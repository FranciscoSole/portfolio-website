import { defaultLanguage, isLanguageCode, type LanguageCode } from './languages';

const preference = 'portfolio-language';

export function preferredLanguage(): LanguageCode {
  try {
    const stored = localStorage.getItem(preference);
    if (stored && isLanguageCode(stored)) return stored;
  } catch {
    // Storage is optional in private browsing.
  }
  return defaultLanguage;
}

export function rememberLanguage(code: LanguageCode) {
  try {
    localStorage.setItem(preference, code);
  } catch {
    // The in-memory selection remains usable.
  }
}

export function resolveLanguage(preferred: LanguageCode, options: readonly { code: LanguageCode }[]) {
  return options.some(({ code }) => code === preferred) ? preferred : options[0]?.code ?? preferred;
}
