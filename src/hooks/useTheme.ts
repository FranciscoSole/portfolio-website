import { useEffect, useState } from 'react';

type Theme = 'system' | 'light' | 'dark';

export function syncFavicon(theme: Theme) {
  const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (!icon) return;

  const system = theme === 'system' ? window.matchMedia('(prefers-color-scheme: dark)') : undefined;
  const update = () => {
    icon.href = theme === 'dark' || system?.matches ? '/fs-dark.svg' : '/fs-light.svg';
  };
  update();
  system?.addEventListener('change', update);
  return () => system?.removeEventListener('change', update);
}

function initialTheme(): Theme {
  if (typeof document === 'undefined') return 'system';
  const scheme = document.documentElement.style.colorScheme;
  return scheme === 'dark' || scheme === 'light' ? scheme : 'system';
}

export function useTheme() {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => syncFavicon(theme), [theme]);

  function choose(next: Theme) {
    const scheme = next === 'system' ? '' : next;
    document.documentElement.style.colorScheme = scheme;
    setTheme(next);
    try {
      if (scheme) localStorage.setItem('portfolio-theme', scheme);
      else localStorage.removeItem('portfolio-theme');
    } catch {
      // The theme still applies when storage is disabled.
    }
  }

  return [theme, choose] as const;
}
