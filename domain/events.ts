const STATUSES = ['upcoming', 'live', 'past', 'cancelled'] as const;

export type Status = (typeof STATUSES)[number];

/** One record of the Feed, as the server sends it. Any field can be missing. */
export type FeedRecord = {
  id: string;
  type?: string | null;
  date?: string | null;
  zone?: {
    id?: number;
    name?: string | null;
    city?: {
      id?: number;
      name?: string | null;
      country?: { id?: number; name?: string | null } | null;
    } | null;
  } | null;
  booked?: number | null;
  capacity?: number | null;
  status?: string | null;
};

export type Event = {
  id: string;
  /** Event type, lower-case, or "Other". */
  type: string;
  /** Event time: wall-clock time in the City, as epoch milliseconds read as UTC. `null` for an Incomplete Event. */
  time: number | null;
  zone: string | null;
  /** The id of the City in the Feed. Two Cities can share a name, so a filter compares ids. */
  cityId: number | null;
  city: string | null;
  country: string | null;
  booked: number | null;
  capacity: number | null;
  /** Seats left. 0 is Full, `null` is unknown. */
  availability: number | null;
  status: Status;
};

/** Turns the Feed into Events by the normalisation table of the spec. `now` is `wallClockNow()`: the wall clock of the device. */
export function normalise(feed: FeedRecord[], now: number): Event[] {
  const events = new Map<string, Event>();
  for (const record of feed) {
    // The Feed is outside the app: a record with no id has no list key and no link, so it is dropped.
    if (typeof record?.id !== 'string' || !record.id) continue;
    // A duplicate id keeps the first record, so the winner follows the order of the Feed (see the spec).
    if (events.has(record.id)) continue;

    const parsed = record.date ? Date.parse(record.date) : NaN;
    const time = Number.isNaN(parsed) ? null : parsed;
    // A missing Status and `upcoming` both follow the Event time; any other Status stays.
    const reported = STATUSES.find((known) => known === record.status) ?? 'upcoming';
    const status = reported === 'upcoming' && time !== null && time < now ? 'past' : reported;
    const booked = typeof record.booked === 'number' ? record.booked : null;
    const capacity = typeof record.capacity === 'number' ? record.capacity : null;
    const city = record.zone?.city;

    events.set(record.id, {
      id: record.id,
      type: (typeof record.type === 'string' && record.type.trim().toLowerCase()) || 'Other',
      time,
      // `||` also turns an empty name into `null`.
      zone: record.zone?.name || null,
      cityId: city?.id ?? null,
      city: city?.name || null,
      country: city?.country?.name ?? null,
      booked,
      capacity,
      availability: availability(booked, capacity),
      status,
    });
  }
  return [...events.values()];
}

/** Availability: seats left. 0 is Full; `null` is unknown (Booked missing, or Capacity missing or 0). */
export function availability(booked: number | null, capacity: number | null): number | null {
  return booked === null || !capacity ? null : Math.max(0, capacity - booked);
}

/** The one label of an Event card. `null` when the Status is open and the Availability is unknown. */
export function availabilityLabel(event: Pick<Event, 'status' | 'availability'>): string | null {
  if (event.status === 'cancelled') return 'Cancelled';
  if (event.status === 'past') return 'Past';
  if (event.availability === null) return null;
  if (event.availability === 0) return 'Full';
  return event.availability === 1 ? '1 seat left' : `${event.availability} seats left`;
}

/** Whether an Event shows the fill bar: it has seats to book (not past, not cancelled) and a known Availability. */
export function showsFillBar({ status, availability }: Pick<Event, 'status' | 'availability'>): boolean {
  return status !== 'past' && status !== 'cancelled' && availability !== null;
}

/** Booked and Capacity for the Event screen, as far as the Feed gives them. `null` when it gives neither. */
export function bookedLabel({ booked, capacity }: Pick<Event, 'booked' | 'capacity'>): string | null {
  if (booked === null) return capacity === null ? null : `Capacity ${capacity}`;
  return capacity === null ? `${booked} booked` : `${booked} of ${capacity} booked`;
}

/** Sort order "Soonest": Event time, then id. An Event with no Event time goes last. */
export function soonestFirst(a: Event, b: Event): number {
  if (a.time !== b.time) return (a.time ?? Infinity) - (b.time ?? Infinity);
  // shortcut: ids compare as text, so evt_1044 sorts before evt_24; the order is fixed, not numeric.
  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}
