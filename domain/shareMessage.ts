import type { Event } from './events';
import { formatEventTime } from './eventTime';

/** The text the user shares: Event type, Zone, City and Event time, then the link on its own line. */
export function shareMessage(event: Pick<Event, 'type' | 'zone' | 'city' | 'time'>, url: string): string {
  const type = event.type.charAt(0).toUpperCase() + event.type.slice(1);
  // The placeholders are those of the Event card.
  const location = event.zone && event.city ? `${event.zone}, ${event.city}` : 'Location TBA';
  return `${type} · ${location} · ${formatEventTime(event.time)}\n${url}`;
}
