import { z } from 'zod';
import type { LanguageCode } from '../i18n/languages';
import { languageOptions } from '../models/languages';
import { portfolio } from '../models/portfolio';
import { getJson } from './http';

const languagesResponse = z.object({ items: languageOptions });
const languagesPath = import.meta.env.VITE_LANGUAGES_ENDPOINT || '/api/v1/languages';
const portfolioPath = import.meta.env.VITE_PORTFOLIO_ENDPOINT || '/api/v1/portfolio';

export async function getLanguages(signal: AbortSignal) {
  return languagesResponse.parse(await getJson(languagesPath, signal)).items;
}

export async function getPortfolio(language: LanguageCode, signal: AbortSignal) {
  return portfolio.parse(await getJson(portfolioPath, signal, { lang: language }));
}
