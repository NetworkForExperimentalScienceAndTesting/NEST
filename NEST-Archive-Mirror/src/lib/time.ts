import type { TimeMode } from '../types';

export function formatNow(mode: TimeMode): string {
  const d = new Date();
  if (mode === 'UTC') {
    return d.toISOString().replace('T',' ').replace('Z','Z');
  }
  // Australia/Melbourne is UTC+10 or +11; use toLocaleString with that locale/timezone
  return new Intl.DateTimeFormat('en-AU', {
    timeZone: 'Australia/Melbourne',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false
  }).format(d);
}
