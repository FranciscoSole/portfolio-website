import { useEffect, useState } from 'react';

export function useNow(intervalMs: number | null) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!intervalMs) return;
    const interval = intervalMs;
    let timer: number;
    function tick() {
      const instant = Date.now();
      setNow(instant);
      timer = window.setTimeout(tick, interval - (instant % interval));
    }
    tick();
    return () => window.clearTimeout(timer);
  }, [intervalMs]);
  return now;
}
