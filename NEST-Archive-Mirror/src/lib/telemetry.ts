import type { TelemetryEvent } from '../types';

type Sub = (e: TelemetryEvent) => void;

const subs: Sub[] = [];
const events: TelemetryEvent[] = [];

export function onTelemetry(sub: Sub) {
  subs.push(sub);
  return () => {
    const i = subs.indexOf(sub);
    if (i >= 0) subs.splice(i, 1);
  };
}

export function logTelemetry(e: TelemetryEvent) {
  events.push(e);
  subs.forEach(s => s(e));
}

export function getTelemetry() {
  return events.slice().reverse();
}
