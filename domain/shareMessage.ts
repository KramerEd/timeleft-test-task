import type { Event } from './events';
import { formatEventTime } from './eventTime';
import { locationLabel } from './location';

/** The text the user shares: Event type, Zone, City and Event time, then the link on its own line. */
export function shareMessage(event: Pick<Event, 'type' | 'zone' | 'city' | 'time'>, url: string): string {
  const type = event.type.charAt(0).toUpperCase() + event.type.slice(1);
  return `${type} · ${locationLabel(event.zone, event.city)} · ${formatEventTime(event.time)}\n${url}`;
}
