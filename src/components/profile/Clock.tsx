import { useMemo } from 'react';
import { useNow } from './useNow';

export function Clock({ timeZone }: { timeZone: string }) {
  const clock = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZoneName: 'shortOffset',
      });
    } catch {
      return null;
    }
  }, [timeZone]);
  const now = useNow(clock ? 1000 : null);
  return clock ? <time className="clock">{clock.format(now).replace('GMT', 'UTC')}</time> : null;
}
