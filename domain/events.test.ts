import {
  availability,
  availabilityLabel,
  bookedLabel,
  normalise,
  showsFillBar,
  soonestFirst,
  type FeedRecord,
} from './events';

// A record with an id `evt_<number>` is copied from the Feed (2026-12-14), field by field.
// A record with an id `evt_x_...`, or with no id, is made up: the Feed has no such case.
const NOW = Date.parse('2026-12-14T12:00:00Z');

const paris = { id: 1, name: 'Paris', country: { id: 1, name: 'France' } };
const london = { id: 11, name: 'London', country: { id: 7, name: 'United Kingdom' } };
const madrid = { id: 4, name: 'Madrid', country: { id: 2, name: 'Spain' } };
const one = (record: FeedRecord, now = NOW) => normalise([record], now)[0];

describe('normalise: one case per row of the normalisation table', () => {
  test('a clean record keeps its values', () => {
    expect(
      one({ id: 'evt_777', type: 'run', date: '2025-01-01T07:00:00Z', zone: { id: 5, name: 'Le Marais', city: paris }, booked: 6, capacity: 10, status: 'past' }),
    ).toEqual({
      id: 'evt_777',
      type: 'run',
      time: Date.parse('2025-01-01T07:00:00Z'),
      zone: 'Le Marais',
      cityId: 1,
      city: 'Paris',
      country: 'France',
      booked: 6,
      capacity: 10,
      availability: 4,
      status: 'past',
    });
  });

  test('Event type with mixed case or padding is trimmed and lower-cased', () => {
    expect(one({ id: 'evt_489', type: ' drink ', date: '2026-09-05T18:00:00Z', zone: { id: 2, name: 'Rive Gauche', city: paris }, booked: 52, capacity: 60, status: 'past' }).type).toBe('drink');
    expect(one({ id: 'evt_832', type: 'DRINK', date: '2026-01-21T16:00:00Z', zone: { id: 26, name: 'Shoreditch', city: london }, booked: 4, capacity: 8, status: 'past' }).type).toBe('drink');
  });

  test('Event type empty or null is "Other"', () => {
    expect(one({ id: 'evt_308', type: '', date: '2027-04-12T08:00:00Z', zone: { id: 4, name: 'Montmartre', city: paris }, booked: 5, capacity: 6, status: 'upcoming' }).type).toBe('Other');
    expect(one({ id: 'evt_503', type: null, date: '2026-07-23T17:00:00Z', zone: { id: 12, name: 'Lavapiés', city: madrid }, booked: 4, capacity: 6, status: 'past' }).type).toBe('Other');
  });

  test('Event time null gives an Incomplete Event with no Event time', () => {
    const event = one({ id: 'evt_894', type: 'run', date: null, zone: { id: 4, name: 'Montmartre', city: paris }, booked: 5, capacity: 60, status: 'upcoming' });
    expect(event.time).toBeNull();
    expect(event.status).toBe('upcoming');
  });

  test('Zone or City null gives an Incomplete Event with no Zone or City', () => {
    expect(one({ id: 'evt_1147', type: 'dinner', date: '2025-02-05T20:00:00Z', zone: null, booked: 5, capacity: 10, status: 'past' })).toMatchObject({ zone: null, city: null, country: null });
    expect(one({ id: 'evt_530', type: 'drink', date: '2027-04-13T16:30:00Z', zone: { id: 10, name: 'Malasaña', city: null }, booked: 3, capacity: 10, status: 'upcoming' })).toMatchObject({ zone: 'Malasaña', city: null, country: null });
    // evt_60 has an empty Zone name.
    expect(one({ id: 'evt_60', type: 'run', date: '2025-07-30T08:30:00Z', zone: { id: 17, name: '', city: { id: 7, name: 'New York', country: { id: 4, name: 'United States' } } }, booked: 26, capacity: 60, status: 'past' })).toMatchObject({ zone: null, city: 'New York' });
  });

  test('Booked null or Capacity 0 gives unknown Availability', () => {
    expect(one({ id: 'evt_559', type: 'run', date: '2027-01-01T07:30:00Z', zone: { id: 18, name: 'Lower East Side', city: { id: 7, name: 'New York', country: { id: 4, name: 'United States' } } }, booked: null, capacity: 20, status: 'upcoming' }).availability).toBeNull();
    expect(one({ id: 'evt_114', type: 'run', date: '2028-12-07T08:30:00Z', zone: { id: 5, name: 'Le Marais', city: paris }, booked: 0, capacity: 0, status: 'upcoming' }).availability).toBeNull();
  });

  test('Booked above Capacity is Full', () => {
    expect(one({ id: 'evt_87', type: 'dinner', date: '2028-07-29T19:30:00Z', zone: { id: 10, name: 'Malasaña', city: madrid }, booked: 16, capacity: 12, status: 'upcoming' }).availability).toBe(0);
  });

  test('Status missing or null follows the Event time', () => {
    // evt_653 has no status key; its Event time has passed.
    expect(one({ id: 'evt_653', type: 'drink', date: '2026-07-11T21:30:00Z', zone: { id: 7, name: 'Croix-Rousse', city: { id: 2, name: 'Lyon', country: { id: 1, name: 'France' } } }, booked: 30, capacity: 60 }).status).toBe('past');
    expect(one({ id: 'evt_845', type: 'drink', date: '2028-04-12T16:00:00Z', zone: { id: 1, name: '11th', city: paris }, booked: 15, capacity: 60, status: null }).status).toBe('upcoming');
  });

  test('Status upcoming with a passed Event time is past', () => {
    const evt1070: FeedRecord = { id: 'evt_1070', type: 'dinner', date: '2025-08-29T17:30:00Z', zone: { id: 13, name: 'Pinheiros', city: { id: 5, name: 'São Paulo', country: { id: 3, name: 'Brazil' } } }, booked: 8, capacity: 10, status: 'upcoming' };
    expect(one(evt1070).status).toBe('past');
    // The rule reads the current time from its parameter.
    expect(one(evt1070, Date.parse('2025-08-29T17:00:00Z')).status).toBe('upcoming');
  });

  test('Status past with a future Event time stays past', () => {
    expect(one({ id: 'evt_123', type: 'run', date: '2027-12-30T07:00:00Z', zone: { id: 4, name: 'Montmartre', city: paris }, booked: 0, capacity: 6, status: 'past' }).status).toBe('past');
  });

  // evt_219 is in the Feed twice, as two different Events. Both records are copied from the Feed.
  const drink219 = { id: 'evt_219', type: 'drink', date: '2026-10-27T16:00:00Z', zone: { id: 3, name: 'Rive Droite', city: paris }, booked: 2, capacity: 8, status: 'past' };
  const dinner219 = { id: 'evt_219', type: 'dinner', date: '2027-12-13T20:30:00Z', zone: { id: 28, name: 'Brixton', city: london }, booked: 23, capacity: 40, status: 'upcoming' };

  test('Duplicate id evt_219 gives one Event: the first record', () => {
    const events = normalise([drink219, dinner219], NOW);
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({ id: 'evt_219', type: 'drink', zone: 'Rive Droite' });
  });

  test('Duplicate id: the winner follows the order of the Feed, so a reversed Feed opens the other Event', () => {
    // The known cost of "keep the first". The app has no other key that the server could resolve in a link.
    const events = normalise([dinner219, drink219], NOW);
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({ id: 'evt_219', type: 'dinner', zone: 'Brixton', status: 'upcoming' });
  });

  test('Duplicate id: the records around it keep their place', () => {
    const other = { id: 'evt_x_other', type: 'run', date: '2027-01-01T07:00:00Z', zone: null, booked: 1, capacity: 8, status: 'upcoming' };
    expect(normalise([drink219, other, dinner219], NOW).map((event) => event.id)).toEqual(['evt_219', 'evt_x_other']);
  });

  test('A record with no id, or a record that is no object, is dropped and does not stop the Feed', () => {
    // Made-up: the Feed has no such record today. Without an id there is no list key and no link.
    const feed = [{ type: 'run' }, null, 'text', { id: 7, type: 'run' }, { id: '', type: 'run' }, drink219] as unknown as FeedRecord[];
    expect(normalise(feed, NOW).map((event) => event.id)).toEqual(['evt_219']);
  });
});

test('soonestFirst orders by Event time, then by id, with no Event time last', () => {
  const rivedroite = { id: 3, name: 'Rive Droite', city: paris };
  const events = normalise(
    [
      { id: 'evt_894', type: 'run', date: null, zone: { id: 4, name: 'Montmartre', city: paris }, booked: 5, capacity: 60, status: 'upcoming' },
      // evt_383 and evt_231 share their Event time.
      { id: 'evt_383', type: 'run', date: '2025-06-11T09:00:00Z', zone: rivedroite, booked: 4, capacity: 6, status: 'past' },
      { id: 'evt_231', type: 'run', date: '2025-06-11T09:00:00Z', zone: { id: 13, name: 'Pinheiros', city: { id: 5, name: 'São Paulo', country: { id: 3, name: 'Brazil' } } }, booked: 21, capacity: 40, status: 'past' },
      { id: 'evt_62', type: 'drink', date: '2025-02-20T18:30:00Z', zone: rivedroite, booked: 6, capacity: 10, status: 'past' },
    ],
    NOW,
  );
  expect(events.sort(soonestFirst).map((event) => event.id)).toEqual(['evt_62', 'evt_231', 'evt_383', 'evt_894']);
});

describe('availability', () => {
  test('Booked below Capacity gives the seats left', () => {
    expect(availability(6, 12)).toBe(6);
  });

  test('Booked equal to Capacity is Full', () => {
    expect(availability(20, 20)).toBe(0);
  });

  test('Booked above Capacity is Full (evt_87)', () => {
    expect(availability(16, 12)).toBe(0);
  });

  test('Booked null is unknown', () => {
    expect(availability(null, 20)).toBeNull();
  });

  test('Capacity 0 is unknown', () => {
    expect(availability(0, 0)).toBeNull();
  });
});

test('availabilityLabel names the Status first, then the seats', () => {
  expect(availabilityLabel({ status: 'cancelled', availability: 5 })).toBe('Cancelled');
  expect(availabilityLabel({ status: 'past', availability: null })).toBe('Past');
  expect(availabilityLabel({ status: 'upcoming', availability: 0 })).toBe('Full');
  expect(availabilityLabel({ status: 'live', availability: 6 })).toBe('6 seats left');
  expect(availabilityLabel({ status: 'upcoming', availability: 1 })).toBe('1 seat left');
  expect(availabilityLabel({ status: 'upcoming', availability: null })).toBeNull();
});

test('showsFillBar: only an Event with seats to book and a known Availability', () => {
  expect(showsFillBar({ status: 'past', availability: 5 })).toBe(false);
  expect(showsFillBar({ status: 'cancelled', availability: 5 })).toBe(false);
  expect(showsFillBar({ status: 'upcoming', availability: 5 })).toBe(true);
  expect(showsFillBar({ status: 'live', availability: 0 })).toBe(true);
  expect(showsFillBar({ status: 'upcoming', availability: null })).toBe(false);
});

test('bookedLabel shows the numbers the Feed gives, and nothing in place of a missing one', () => {
  expect(bookedLabel({ booked: 6, capacity: 12 })).toBe('6 of 12 booked');
  expect(bookedLabel({ booked: 14, capacity: null })).toBe('14 booked');
  expect(bookedLabel({ booked: null, capacity: 12 })).toBe('Capacity 12');
  expect(bookedLabel({ booked: null, capacity: null })).toBeNull();
});
