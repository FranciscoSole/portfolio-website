import type { Job } from '../../models/experience';

export function firstJobStart(jobs: readonly Pick<Job, 'startDate'>[]) {
  // Validated YYYY-MM-DD strings sort chronologically.
  return jobs.reduce<string | undefined>(
    (first, job) => (!first || job.startDate < first ? job.startDate : first),
    undefined,
  );
}

export function completedYears(startDate: string, now: number, timeZone?: string | null) {
  const [year, month, day] = startDate.split('-').map(Number);
  const today = new Date(now);
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en', { timeZone: timeZone ?? 'UTC' }).formatToParts(today);
  } catch {
    parts = new Intl.DateTimeFormat('en', { timeZone: 'UTC' }).formatToParts(today);
  }
  const value = (unit: 'year' | 'month' | 'day') => Number(parts.find((part) => part.type === unit)?.value);
  const currentMonth = value('month');
  const beforeAnniversary = currentMonth < month || (currentMonth === month && value('day') < day);
  return Math.max(0, value('year') - year - Number(beforeAnniversary));
}
