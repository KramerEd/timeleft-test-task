import { formatEventTime } from './eventTime';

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
