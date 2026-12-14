import type { Event, Status } from './events';

/** What the Summary row can select: one Status, or all Events. */
export type StatusFilter = Status | 'all';

/** The total number of Events and the number of Events per Status. */
export type Summary = Record<StatusFilter, number>;

export function summarise(events: Event[]): Summary {
  const summary: Summary = { all: events.length, upcoming: 0, live: 0, past: 0, cancelled: 0 };
  for (const event of events) summary[event.status] += 1;
  return summary;
}

/** The Events that a chip of the Summary row shows. */
export function withStatus(events: Event[], selected: StatusFilter): Event[] {
  return selected === 'all' ? events : events.filter((event) => event.status === selected);
}
