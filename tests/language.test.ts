import { afterEach, expect, it, vi } from 'vitest';
import { period } from '../src/i18n/dates';
import { preferredLanguage, rememberLanguage, resolveLanguage } from '../src/i18n/preference';
import { portfolioQuery } from '../src/api/queries';

afterEach(() => vi.unstubAllGlobals());

it('selects only a published language and keeps the preference while loading', () => {
  expect(resolveLanguage('ENG', [])).toBe('ENG');
  expect(resolveLanguage('ESP', [{ code: 'ENG' }])).toBe('ENG');
  expect(resolveLanguage('ESP', [{ code: 'ENG' }, { code: 'ESP' }])).toBe('ESP');
  expect(portfolioQuery('ESP').queryKey).not.toEqual(portfolioQuery('ENG').queryKey);
});

it('ignores unsupported preferences and works with storage disabled', () => {
  vi.stubGlobal('localStorage', { getItem: () => 'DEU' });
  expect(preferredLanguage()).toBe('ESP');
  const denied = () => {
    throw new Error('unavailable');
  };
  vi.stubGlobal('localStorage', { getItem: denied, setItem: denied });
  expect(preferredLanguage()).toBe('ESP');
  expect(() => rememberLanguage('ENG')).not.toThrow();
});

it('formats calendar months and open periods in the selected language', () => {
  expect(period('2024-02-01', null, 'ENG')).toBe('Feb 2024 — Present');
  expect(period('2024-02-01', null, 'ESP')).toBe('feb 2024 — Actualidad');
  expect(period(null, null, 'ESP')).toBe('');
});
