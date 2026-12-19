import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import type { Copy } from '../../i18n/messages';
import { PreferenceMenu } from './PreferenceMenu';

const icons = { system: Monitor, light: Sun, dark: Moon } as const;

export function ThemeSelector({ copy }: { copy: Copy }) {
  const [theme, setTheme] = useTheme();
  const Icon = icons[theme];
  const options = (['system', 'light', 'dark'] as const).map((value) => {
    const OptionIcon = icons[value];
    return { value, label: copy[value], icon: <OptionIcon size={16} /> };
  });

  return (
    <PreferenceMenu label={copy.theme} options={options} value={theme} onChange={setTheme}>
      <Icon size={18} aria-hidden />
    </PreferenceMenu>
  );
}
