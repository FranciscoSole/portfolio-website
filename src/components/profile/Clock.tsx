import { useEffect, useMemo, useState } from 'react';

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
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!clock) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [clock]);
  return clock ? <time className="clock">{clock.format(now).replace('GMT', 'UTC')}</time> : null;
}
