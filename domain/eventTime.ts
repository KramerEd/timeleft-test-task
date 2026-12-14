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
