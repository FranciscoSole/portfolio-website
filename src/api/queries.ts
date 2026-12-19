import { queryOptions } from '@tanstack/react-query';
import type { LanguageCode } from '../i18n/languages';
import { getLanguages, getPortfolio } from './client';

export const languagesQuery = queryOptions({
  queryKey: ['languages'],
  queryFn: ({ signal }) => getLanguages(signal),
});

export function portfolioQuery(language: LanguageCode) {
  return queryOptions({
    queryKey: ['portfolio', language],
    queryFn: async ({ signal }) => ({ language, content: await getPortfolio(language, signal) }),
  });
}
