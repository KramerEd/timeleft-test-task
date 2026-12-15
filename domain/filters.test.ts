import { normalise } from './events';
import { activeCount, cityOptions, NO_FILTERS, sorted, typeOptions, withFilters } from './filters';

// evt_777, evt_536, evt_786 and evt_1000 are copied from the Feed (2026-12-14).
// A record with an id `evt_x_...` is made up: the Feed cannot have that id. Each one gives the sort orders a case to place.
const NOW = Date.parse('2026-12-14T12:00:00Z');
const paris = { id: 1, name: 'Paris', country: { id: 1, name: 'France' } };
const lyon = { id: 2, name: 'Lyon', country: { id: 1, name: 'France' } };
const zurich = { id: 10, name: 'Zürich', country: { id: 6, name: 'Switzerland' } };
const malaga = { id: 3, name: 'Málaga', country: { id: 2, name: 'Spain' } };

const events = normalise(
  [
    { id: 'evt_777', type: 'run', date: '2025-01-01T07:00:00Z', zone: { id: 5, name: 'Le Marais', city: paris }, booked: 6, capacity: 10, status: 'past' },
    { id: 'evt_536', type: 'dinner', date: '2025-01-25T17:00:00Z', zone: { id: 25, name: 'Altstadt', city: zurich }, booked: 3, capacity: 8, status: 'past' },
    { id: 'evt_786', type: 'dinner', date: '2028-10-18T18:00:00Z', zone: { id: 25, name: 'Altstadt', city: zurich }, booked: 5, capacity: 12, status: 'upcoming' },
    { id: 'evt_1000', type: 'drink', date: '2028-12-28T21:00:00Z', zone: { id: 6, name: "Presqu'île", city: lyon }, booked: 6, capacity: 12, status: 'upcoming' },
    // Made up: no Event time.
    { id: 'evt_x_no_time', type: 'dinner', date: null, zone: { id: 1, name: '11th', city: paris }, booked: 2, capacity: 60, status: 'upcoming' },
    // Made up: no Booked, so the Availability is unknown.
    { id: 'evt_x_no_booked', type: 'drink', date: '2027-01-27T21:00:00Z', zone: { id: 9, name: 'Soho', city: malaga }, booked: null, capacity: 12, status: 'upcoming' },
    // Made up: no Zone, so no City.
    { id: 'evt_x_no_zone', type: 'run', date: '2027-03-02T07:00:00Z', zone: null, booked: 6, capacity: 12, status: 'upcoming' },
  ],
  NOW,
);
const ids = (list: typeof events) => list.map((event) => event.id);

describe('withFilters', () => {
  test('no filter keeps every Event', () => {
    expect(withFilters(events, NO_FILTERS)).toHaveLength(7);
  });

  test('an Event type keeps the Events of that type', () => {
    expect(ids(withFilters(events, { ...NO_FILTERS, type: 'drink' }))).toEqual(['evt_1000', 'evt_x_no_booked']);
  });

  test('a City keeps the Events of that City', () => {
    expect(ids(withFilters(events, { ...NO_FILTERS, city: 10 }))).toEqual(['evt_536', 'evt_786']);
  });

  test('an Event type and a City together keep the Events that match both', () => {
    expect(ids(withFilters(events, { ...NO_FILTERS, type: 'dinner', city: 1 }))).toEqual(['evt_x_no_time']);
    expect(withFilters(events, { ...NO_FILTERS, type: 'drink', city: 10 })).toEqual([]);
  });
});

describe('sorted', () => {
  test('"Soonest" puts the earliest Event time first and an Event with no Event time last', () => {
    expect(ids(sorted(events, 'soonest'))).toEqual(['evt_777', 'evt_536', 'evt_x_no_booked', 'evt_x_no_zone', 'evt_786', 'evt_1000', 'evt_x_no_time']);
  });

  test('"Latest" puts the latest Event time first and an Event with no Event time last', () => {
    expect(ids(sorted(events, 'latest'))).toEqual(['evt_1000', 'evt_786', 'evt_x_no_zone', 'evt_x_no_booked', 'evt_536', 'evt_777', 'evt_x_no_time']);
  });

  test('"Most seats left" puts the highest Availability first, then unknown Availability, then past Events', () => {
    // evt_x_no_zone and evt_1000 both have 6 seats left: the sooner one first. The two past Events go last, soonest first.
    expect(ids(sorted(events, 'seats'))).toEqual(['evt_x_no_time', 'evt_786', 'evt_x_no_zone', 'evt_1000', 'evt_x_no_booked', 'evt_777', 'evt_536']);
  });

  test('a filter and a sort order work together', () => {
    expect(ids(sorted(withFilters(events, { ...NO_FILTERS, type: 'dinner' }), 'latest'))).toEqual(['evt_786', 'evt_536', 'evt_x_no_time']);
  });

  test('sorted does not change the list it gets', () => {
    const before = ids(events);
    sorted(events, 'latest');
    expect(ids(events)).toEqual(before);
  });
});

test('typeOptions lists each Event type of the Feed once', () => {
  expect(typeOptions(events)).toEqual(['dinner', 'drink', 'run']);
});

test('cityOptions lists each City once, in alphabetical order, accents ignored', () => {
  expect(cityOptions(events)).toEqual([
    { id: 2, name: 'Lyon' },
    { id: 3, name: 'Málaga' },
    { id: 1, name: 'Paris' },
    { id: 10, name: 'Zürich' },
  ]);
});

test('activeCount counts the Event type and the City, not the sort order', () => {
  expect(activeCount(NO_FILTERS)).toBe(0);
  expect(activeCount({ type: 'run', city: 10, sort: 'latest' })).toBe(2);
  expect(activeCount({ ...NO_FILTERS, sort: 'seats' })).toBe(0);
});

describe('"Most seats left" ranks the seats a user can book', () => {
  // Made-up records: one per case of the rule.
  const zone = { id: 5, name: 'Le Marais', city: paris };
  const record = (id: string, status: string | null, booked: number | null, capacity: number | null, date: string | null = '2027-06-01T19:00:00Z') => ({ id, type: 'dinner', date, zone, booked, capacity, status });
  const mixed = normalise(
    [
      record('evt_x_past_60', 'past', 0, 60, '2025-09-16T09:00:00Z'),
      record('evt_x_cancelled_50', 'cancelled', 0, 50),
      record('evt_x_full', 'upcoming', 20, 20),
      record('evt_x_overbooked', 'upcoming', 16, 12),
      record('evt_x_no_booked', 'upcoming', null, 20),
      record('evt_x_capacity_0', 'upcoming', 0, 0),
      record('evt_x_open_2', 'upcoming', 6, 8),
      record('evt_x_live_5', 'live', 5, 10),
      record('evt_x_open_5_later', 'upcoming', 5, 10, '2027-06-02T19:00:00Z'),
      record('evt_x_open_5_tba', 'upcoming', 5, 10, null),
      record('evt_x_open_9', null, 1, 10),
    ],
    NOW,
  );

  test('open Events with seats lead, then Full, then unknown Availability, then past and cancelled', () => {
    expect(ids(sorted(mixed, 'seats'))).toEqual([
      'evt_x_open_9',
      // 5 seats three times: soonest first, no Event time last.
      'evt_x_live_5',
      'evt_x_open_5_later',
      'evt_x_open_5_tba',
      'evt_x_open_2',
      // Full: Booked equal to Capacity, and Booked above Capacity. Same Event time, so by id.
      'evt_x_full',
      'evt_x_overbooked',
      // Unknown Availability: Capacity 0, and no Booked.
      'evt_x_capacity_0',
      'evt_x_no_booked',
      // Nobody can book these, whatever their seat numbers say.
      'evt_x_past_60',
      'evt_x_cancelled_50',
    ]);
  });

  test('the order does not depend on the order of the Feed', () => {
    expect(ids(sorted([...mixed].reverse(), 'seats'))).toEqual(ids(sorted(mixed, 'seats')));
  });
});
