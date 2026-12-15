import { clock, dayLabel, fullEventTime, withDayHeaders, type DayHeader } from './days';
import type { Event } from './events';

const at = (iso: string) => Date.parse(iso);
const NOW = at('2026-12-14T10:00:00Z');

// Made up: only `id` and `time` matter to the grouping.
const event = (id: string, iso: string | null) => ({ id, time: iso && at(iso) }) as Event;
const headers = (rows: (Event | DayHeader)[]) => rows.map((row) => ('day' in row ? `# ${row.label}` : row.id));

describe('withDayHeaders', () => {
  test('Events on one wall-clock date share a header', () => {
    const rows = withDayHeaders([event('a', '2026-12-14T17:00:00Z'), event('b', '2026-12-14T19:00:00Z')], NOW);
    expect(headers(rows)).toEqual(['# Monday 14 December', 'a', 'b']);
  });

  test('23:30 and 00:15 fall in two days, on a device that is not in UTC', () => {
    // `npm test` runs in Australia/Melbourne, where both instants are on the same local date.
    const rows = withDayHeaders([event('late', '2026-12-14T23:30:00Z'), event('early', '2026-12-15T00:15:00Z')], NOW);
    expect(headers(rows)).toEqual(['# Monday 14 December', 'late', '# Tuesday 15 December', 'early']);
  });

  test('Events with no Event time form the last section, "Date TBA"', () => {
    const rows = withDayHeaders([event('a', '2026-12-14T19:00:00Z'), event('x', null), event('y', null)], NOW);
    expect(headers(rows)).toEqual(['# Monday 14 December', 'a', '# Date TBA', 'x', 'y']);
  });

  test('only the header of the device date is marked as today', () => {
    const rows = withDayHeaders([event('a', '2026-12-14T19:00:00Z'), event('b', '2026-12-15T19:00:00Z'), event('x', null)], NOW);
    expect(rows.filter((row): row is DayHeader => 'day' in row).map((row) => row.today)).toEqual([true, false, false]);
  });

  test('no Events give no headers', () => {
    expect(withDayHeaders([], NOW)).toEqual([]);
  });
});

describe('dayLabel', () => {
  test('the year is hidden in the current year', () => {
    expect(dayLabel(at('2026-12-31T23:30:00Z'), NOW)).toBe('Thursday 31 December');
  });

  test('the year shows when it differs from the current year', () => {
    // evt_777
    expect(dayLabel(at('2025-01-01T07:00:00Z'), NOW)).toBe('Wednesday 1 January 2025');
    expect(dayLabel(at('2027-01-01T00:00:00Z'), NOW)).toBe('Friday 1 January 2027');
  });
});

test('clock gives the hour of the Feed in 24-hour time', () => {
  expect(clock(at('2025-01-01T07:00:00Z'))).toBe('07:00');
  expect(clock(null)).toBe('TBA');
});

test('fullEventTime spells the day, the date and the hour', () => {
  expect(fullEventTime(at('2026-12-14T19:00:00Z'))).toBe('Monday 14 December 2026 at 19:00');
  expect(fullEventTime(null)).toBe('Date TBA');
});
