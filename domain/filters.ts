import { soonestFirst, type Event } from './events';

export type SortOrder = 'soonest' | 'latest' | 'seats';

/** The choices of the filter sheet. `null` means all Event types, or all Cities. */
export type Filters = { type: string | null; city: number | null; sort: SortOrder };

export const NO_FILTERS: Filters = { type: null, city: null, sort: 'soonest' };

/** How many filters narrow the list. The sort order narrows nothing, so it does not count. */
export function activeCount(filters: Filters): number {
  return Number(filters.type !== null) + Number(filters.city !== null);
}

export function withFilters(events: Event[], { type, city }: Filters): Event[] {
  return events.filter((event) => (type === null || event.type === type) && (city === null || event.cityId === city));
}

// The same tie-break as `soonestFirst`: ids compare as text.
const byId = (a: Event, b: Event) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

/**
 * The seats a user can book, as a rank for "Most seats left". An open Event (upcoming or live) with seats ranks by them.
 * Below every such Event: Full (0), then unknown Availability (-1), then past and cancelled (-2), whose seats nobody can book.
 */
function bookableSeats({ status, availability }: Event): number {
  if (status === 'past' || status === 'cancelled') return -2;
  return availability ?? -1;
}

// "Latest" puts its Incomplete Events last: `-Infinity` is below every real value.
const ORDERS: Record<SortOrder, (a: Event, b: Event) => number> = {
  soonest: soonestFirst,
  latest: (a, b) => (b.time ?? -Infinity) - (a.time ?? -Infinity) || byId(a, b),
  seats: (a, b) => bookableSeats(b) - bookableSeats(a) || soonestFirst(a, b),
};

/** A sorted copy of `events`. Equal values keep a fixed order by id. */
export function sorted(events: Event[], order: SortOrder): Event[] {
  return [...events].sort(ORDERS[order]);
}

/** The Event types of the Feed, in alphabetical order. */
export function typeOptions(events: Event[]): string[] {
  return [...new Set(events.map((event) => event.type))].sort((a, b) => a.localeCompare(b));
}

/** The Cities of the Feed, in alphabetical order. An Event with no City adds none. */
export function cityOptions(events: Event[]): { id: number; name: string }[] {
  const cities = new Map<number, string>();
  for (const event of events) if (event.cityId !== null && event.city !== null) cities.set(event.cityId, event.city);
  return [...cities].map(([id, name]) => ({ id, name })).sort((a, b) => a.name.localeCompare(b.name));
}
