import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getLanguages, getPortfolio } from './api/client';
import { defaultLanguage, isLanguageCode, languageSettings, type LanguageCode } from './i18n/languages';

const preference = 'portfolio-language';

function preferredLanguage(): LanguageCode {
  try {
    const stored = localStorage.getItem(preference);
    if (stored && isLanguageCode(stored)) return stored;
  } catch {
    // Storage is optional in private browsing.
  }
  return defaultLanguage;
}

export function usePortfolio() {
  const [preferred, setPreferred] = useState(preferredLanguage);
  const languages = useQuery({
    queryKey: ['languages'],
    queryFn: ({ signal }) => getLanguages(signal),
  });
  const options = languages.data ?? [];
  const language = options.find(({ code }) => code === preferred)?.code ?? options[0]?.code ?? preferred;
  const portfolio = useQuery({
    queryKey: ['portfolio', language],
    queryFn: ({ signal }) => getPortfolio(language, signal),
    enabled: options.length > 0,
  });

  useEffect(() => {
    document.documentElement.lang = languageSettings[language].html;
    document.title = portfolio.data?.profile
      ? `${portfolio.data.profile.name} — ${portfolio.data.profile.role}`
      : 'Portfolio';
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', portfolio.data?.profile?.intro ?? '');
  }, [language, portfolio.data]);

  function setLanguage(code: LanguageCode) {
    setPreferred(code);
    try {
      localStorage.setItem(preference, code);
    } catch {
      /* The in-memory preference still works. */
    }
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
