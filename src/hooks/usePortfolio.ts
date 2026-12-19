import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { languagesQuery, portfolioQuery } from '../api/queries';
import type { LanguageCode } from '../i18n/languages';
import { preferredLanguage, rememberLanguage, resolveLanguage } from '../i18n/preference';

export function usePortfolio() {
  const [preferred, setPreferred] = useState(preferredLanguage);
  const languages = useQuery(languagesQuery);
  const options = languages.data ?? [];
  const language = resolveLanguage(preferred, options);
  const portfolio = useQuery({ ...portfolioQuery(language), enabled: options.length > 0 });

  function setLanguage(code: LanguageCode) {
    setPreferred(code);
    rememberLanguage(code);
  }

  return {
    languages: options,
    language,
    setLanguage,
    data: portfolio.data,
    error: languages.isError || portfolio.isError,
    retry: languages.isError ? languages.refetch : portfolio.refetch,
  };
}
