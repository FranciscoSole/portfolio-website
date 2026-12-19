import type { LanguageCode } from '../i18n/languages';
import { languages, portfolio } from './contract';

const base = import.meta.env.VITE_API_BASE_URL;
const languagesPath = import.meta.env.VITE_LANGUAGES_ENDPOINT || '/api/v1/languages';
const portfolioPath = import.meta.env.VITE_PORTFOLIO_ENDPOINT || '/api/v1/portfolio';

async function get(path: string, signal: AbortSignal, lang?: LanguageCode): Promise<unknown> {
  const url = new URL(path, base || window.location.origin);
  if (lang) url.searchParams.set('lang', lang);

  const response = await fetch(url, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(12000)]),
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) throw new Error(`GET ${url.pathname} failed (${response.status})`);
  return response.json();
}

export async function getLanguages(signal: AbortSignal) {
  return languages.parse(await get(languagesPath, signal));
}

export async function getPortfolio(language: LanguageCode, signal: AbortSignal) {
  return portfolio.parse(await get(portfolioPath, signal, language));
}
