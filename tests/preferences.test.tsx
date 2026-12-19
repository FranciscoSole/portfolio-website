import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import { LanguageSelector } from '../src/components/navigation/LanguageSelector';
import { ThemeSelector } from '../src/components/navigation/ThemeSelector';
import { translations } from '../src/i18n/messages';

const languages = [
  { code: 'ESP', language: 'Español' },
  { code: 'ENG', language: 'English' },
] as const;

it('hides the language menu when only one language is available', () => {
  const html = renderToStaticMarkup(
    <LanguageSelector languages={languages.slice(0, 1)} language="ESP" setLanguage={vi.fn()} />,
  );
  expect(html).toBe('');
});

it('announces the current language and keeps the menu closed initially', () => {
  const html = renderToStaticMarkup(
    <LanguageSelector languages={languages} language="ESP" setLanguage={vi.fn()} />,
  );
  expect(html).toContain('aria-label="Idioma · Español"');
  expect(html).toContain('aria-haspopup="menu"');
  expect(html).toContain('aria-expanded="false"');
  expect(html).not.toContain('role="menuitemradio"');
});

it('defaults to the system setting and announces a saved theme in the current language', () => {
  expect(renderToStaticMarkup(<ThemeSelector copy={translations.ENG} />)).toContain('Theme · System');
  vi.stubGlobal('document', { documentElement: { style: { colorScheme: 'dark' } } });
  try {
    expect(renderToStaticMarkup(<ThemeSelector copy={translations.ESP} />)).toContain('Tema · Oscuro');
  } finally {
    vi.unstubAllGlobals();
  }
});
