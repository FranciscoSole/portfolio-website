import { useState } from 'react';

type Theme = 'system' | 'light' | 'dark';

function initialTheme(): Theme {
  if (typeof document === 'undefined') return 'system';
  const scheme = document.documentElement.style.colorScheme;
  return scheme === 'dark' || scheme === 'light' ? scheme : 'system';
}

export function useTheme() {
  const [theme, setTheme] = useState(initialTheme);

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
