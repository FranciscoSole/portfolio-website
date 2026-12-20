import type { Copy } from '../../i18n/messages';
import { completedYears } from './experience';
import { useNow } from './useNow';

interface ExperienceYearsProps {
  since: string;
  timeZone?: string | null;
  copy: Copy;
}

export function ExperienceYears({ since, timeZone, copy }: ExperienceYearsProps) {
  const now = useNow(60_000);
  const years = completedYears(since, now, timeZone);
  if (!years) return null;
  const label = years === 1 ? copy.oneYear : copy.multipleYears;
  return <span className="experience-years">{label.replace('{years}', String(years))}</span>;
}
