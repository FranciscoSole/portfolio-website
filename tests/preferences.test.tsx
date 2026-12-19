import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import { LanguageSelector } from '../src/components/navigation/LanguageSelector';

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
