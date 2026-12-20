import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, expect, it, vi } from 'vitest';
import { LanguageSelector } from '../src/components/navigation/LanguageSelector';
import { ThemeSelector } from '../src/components/navigation/ThemeSelector';
import { syncFavicon } from '../src/hooks/useTheme';
import { translations } from '../src/i18n/messages';

afterEach(() => vi.unstubAllGlobals());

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
  expect(renderToStaticMarkup(<ThemeSelector copy={translations.ESP} />)).toContain('Tema · Oscuro');
});

it('selects the tab icon for a manual theme without consulting the system', () => {
  const icon = { href: '' };
  vi.stubGlobal('document', { querySelector: () => icon });
  syncFavicon('dark');
  expect(icon.href).toBe('/fs-dark.svg');
  syncFavicon('light');
  expect(icon.href).toBe('/fs-light.svg');
});

it('follows system changes only while the system preference is active', () => {
  const icon = { href: '' };
  const system = Object.assign(new EventTarget(), { matches: true });
  vi.stubGlobal('document', { querySelector: () => icon });
  vi.stubGlobal('window', { matchMedia: () => system });

  const unsubscribe = syncFavicon('system');
  expect(icon.href).toBe('/fs-dark.svg');
  system.matches = false;
  system.dispatchEvent(new Event('change'));
  expect(icon.href).toBe('/fs-light.svg');

  unsubscribe?.();
  system.matches = true;
  system.dispatchEvent(new Event('change'));
  expect(icon.href).toBe('/fs-light.svg');
});
