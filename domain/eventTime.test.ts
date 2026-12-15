import { normalise } from './events';
import { formatEventTime, wallClockNow } from './eventTime';

const format = (iso: string) => formatEventTime(Date.parse(iso));

test('the tests run in a device time zone that is not UTC', () => {
  // `npm test` sets TZ=Australia/Melbourne. In UTC the cases below would pass with local getters too.
  expect(new Date(Date.parse('2026-12-31T23:30:00Z')).getTimezoneOffset()).not.toBe(0);
});

describe('formatEventTime: the day and hour of the Feed, on any device time zone', () => {
  test('a clean Event time has weekday, day, month, year and 24-hour time', () => {
    // evt_777
    expect(format('2025-01-01T07:00:00Z')).toBe('Wed 1 Jan 2025, 07:00');
  });

  test('late evening on 31 December stays in the old year', () => {
    expect(format('2026-12-31T23:30:00Z')).toBe('Thu 31 Dec 2026, 23:30');
  });

  test('midnight on 1 January is in the new year', () => {
    expect(format('2027-01-01T00:00:00Z')).toBe('Fri 1 Jan 2027, 00:00');
  });

  test('the night Europe moves to summer time keeps its hour', () => {
    expect(format('2027-03-28T00:30:00Z')).toBe('Sun 28 Mar 2027, 00:30');
  });

  test('the night Europe moves to winter time keeps its day', () => {
    expect(format('2027-10-31T23:45:00Z')).toBe('Sun 31 Oct 2027, 23:45');
  });

  test('an Event with no Event time shows "Date TBA"', () => {
    expect(formatEventTime(null)).toBe('Date TBA');
  });
});

// A device in another time zone: the same instant with that zone's offset in minutes, as `Date#getTimezoneOffset` gives it.
const device = (instant: string, offset: number) => ({ getTime: () => Date.parse(instant), getTimezoneOffset: () => offset });
const BANGKOK = -420;
const LOS_ANGELES = 480;
const wall = (now: Parameters<typeof wallClockNow>[0]) => new Date(wallClockNow(now)).toISOString();

describe('wallClockNow', () => {
  test('reads the wall clock of the device as if it were UTC, east and west of UTC', () => {
    // 13:00 UTC is 20:00 in Bangkok and 05:00 in Los Angeles.
    expect(wall(device('2028-01-04T13:00:00Z', BANGKOK))).toBe('2028-01-04T20:00:00.000Z');
    expect(wall(device('2028-01-04T13:00:00Z', LOS_ANGELES))).toBe('2028-01-04T05:00:00.000Z');
    expect(wall(device('2028-01-04T13:00:00Z', 0))).toBe('2028-01-04T13:00:00.000Z');
  });

  test('the date is the date on the wall clock', () => {
    // The real time zone of the test run, Melbourne: 13:30 UTC on 31 Dec is 00:30 on 1 Jan.
    expect(wall(new Date('2027-12-31T13:30:00Z'))).toBe('2028-01-01T00:30:00.000Z');
    // 03:00 UTC on 1 Jan is still 31 Dec in Los Angeles.
    expect(wall(device('2028-01-01T03:00:00Z', LOS_ANGELES))).toBe('2027-12-31T19:00:00.000Z');
  });

  test('follows a clock change of the device', () => {
    // Melbourne is at UTC+11 in January and UTC+10 in July: 19:00 on the wall clock both times.
    expect(wall(new Date('2027-01-15T08:00:00Z'))).toBe('2027-01-15T19:00:00.000Z');
    expect(wall(new Date('2027-07-15T09:00:00Z'))).toBe('2027-07-15T19:00:00.000Z');
  });
});

describe('Status and the wall clock', () => {
  // evt_504, copied from the Feed: a dinner in Bangkok at 19:00.
  const evt504 = { id: 'evt_504', type: 'dinner', date: '2028-01-04T19:00:00Z', zone: { id: 29, name: 'Sukhumvit', city: { id: 12, name: 'Bangkok', country: { id: 8, name: 'Thailand' } } }, booked: 20, capacity: 20, status: 'upcoming' };
  const statusAt = (instant: string) => normalise([evt504], wallClockNow(device(instant, BANGKOK)))[0].status;

  test('a 19:00 dinner is upcoming at 18:59 and past at 19:01 on a phone in its City', () => {
    expect(statusAt('2028-01-04T11:59:00Z')).toBe('upcoming');
    expect(statusAt('2028-01-04T12:01:00Z')).toBe('past');
    // 20:00 in Bangkok. The UTC instant kept the dinner upcoming until 02:00 the next day.
    expect(statusAt('2028-01-04T13:00:00Z')).toBe('past');
    expect(normalise([evt504], Date.parse('2028-01-04T13:00:00Z'))[0].status).toBe('upcoming');
  });

  test('the card and the Status read the same clock', () => {
    const now = wallClockNow(device('2028-01-04T13:00:00Z', BANGKOK));
    expect(formatEventTime(normalise([evt504], now)[0].time)).toBe('Tue 4 Jan 2028, 19:00');
    expect(formatEventTime(now)).toBe('Tue 4 Jan 2028, 20:00');
  });
});
