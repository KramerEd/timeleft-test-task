import type { Event } from './events';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// UTC getters everywhere: an Event time is the wall clock in the City, stored as UTC (see `Event.time`).

/** The hour of an Event time on the wall clock in its City: "19:00". `null` gives "TBA". */
export function clock(time: number | null): string {
  if (time === null) return 'TBA';
  const date = new Date(time);
  return `${String(date.getUTCHours()).padStart(2, '0')}:${String(date.getUTCMinutes()).padStart(2, '0')}`;
}

/** One key per calendar date of the Event time. An Event with no Event time has the key "tba". */
export function dayKey(time: number | null): string {
  return time === null ? 'tba' : new Date(time).toISOString().slice(0, 10);
}

/**
 * The header of a day: "Monday 14 December". The year shows only when it is not the year of `now`.
 * `now` is `wallClockNow()`, so it sits on the scale of an Event time.
 */
export function dayLabel(time: number | null, now: number): string {
  if (time === null) return 'Date TBA';
  const date = new Date(time);
  const label = `${DAYS[date.getUTCDay()]} ${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}`;
  return date.getUTCFullYear() === new Date(now).getUTCFullYear() ? label : `${label} ${date.getUTCFullYear()}`;
}

/** The full Event time of the Event screen: "Monday 14 December 2026 at 19:00". */
export function fullEventTime(time: number | null): string {
  if (time === null) return 'Date TBA';
  const date = new Date(time);
  return `${DAYS[date.getUTCDay()]} ${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()} at ${clock(time)}`;
}

export type DayHeader = { day: string; label: string; today: boolean };

/**
 * Puts a day header before the first Event of each day. `events` must already be in time order;
 * Events with no Event time are then last and share the header "Date TBA".
 */
export function withDayHeaders(events: Event[], now: number): (Event | DayHeader)[] {
  const rows: (Event | DayHeader)[] = [];
  let day: string | undefined;
  for (const event of events) {
    const key = dayKey(event.time);
    if (key !== day) rows.push({ day: key, label: dayLabel(event.time, now), today: key === dayKey(now) });
    day = key;
    rows.push(event);
  }
  return rows;
}
