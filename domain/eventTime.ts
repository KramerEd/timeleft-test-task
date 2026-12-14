const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Formats an Event time as wall-clock time in the Event's City, for example "Thu 31 Dec 2026, 23:30".
 * `time` is epoch milliseconds; `null` gives "Date TBA".
 */
export function formatEventTime(time: number | null): string {
  if (time === null) return 'Date TBA';
  // UTC getters: the Feed's hour is the hour in the City, so the device time zone must not shift it.
  const date = new Date(time);
  const clock = `${String(date.getUTCHours()).padStart(2, '0')}:${String(date.getUTCMinutes()).padStart(2, '0')}`;
  return `${DAYS[date.getUTCDay()]} ${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}, ${clock}`;
}

/**
 * "Now" on the scale of an Event time: the wall clock of the device, read as UTC. 20:00 on the device gives 20:00Z.
 * The Feed gives no time zone, so the Status rule compares two wall clocks: exact in the City of the Event,
 * off by the difference between the time zones elsewhere.
 */
export function wallClockNow(now: Pick<Date, 'getTime' | 'getTimezoneOffset'> = new Date()): number {
  return now.getTime() - now.getTimezoneOffset() * 60_000;
}
