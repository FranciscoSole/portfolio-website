import type { LanguageCode } from '../i18n/languages';
import { languages, portfolio } from './contract';
import { getJson } from './http';

const languagesPath = import.meta.env.VITE_LANGUAGES_ENDPOINT || '/api/v1/languages';
const portfolioPath = import.meta.env.VITE_PORTFOLIO_ENDPOINT || '/api/v1/portfolio';

export async function getLanguages(signal: AbortSignal) {
  return languages.parse(await getJson(languagesPath, signal));
}

export async function getPortfolio(language: LanguageCode, signal: AbortSignal) {
  return portfolio.parse(await getJson(portfolioPath, signal, { lang: language }));
}
