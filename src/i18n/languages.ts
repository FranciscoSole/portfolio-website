export const languageSettings = {
  ESP: { locale: 'es-AR', html: 'es' },
  ENG: { locale: 'en-US', html: 'en' },
} as const;

export type LanguageCode = keyof typeof languageSettings;
export const defaultLanguage: LanguageCode = 'ESP';

export function isLanguageCode(code: string): code is LanguageCode {
  return Object.prototype.hasOwnProperty.call(languageSettings, code);
}
