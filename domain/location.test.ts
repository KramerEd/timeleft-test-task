import { normalise } from './events';
import { cityOptions, NO_FILTERS, withFilters } from './filters';
import { locationLabel } from './location';
import { search } from './search';

// The four records are copied from the Feed (2026-12-14): the Feed has every case of a partial location.
const NOW = Date.parse('2026-12-14T12:00:00Z');
const paris = { id: 1, name: 'Paris', country: { id: 1, name: 'France' } };
const events = normalise(
  [
    { id: 'evt_777', type: 'run', date: '2025-01-01T07:00:00Z', zone: { id: 5, name: 'Le Marais', city: paris }, booked: 6, capacity: 10, status: 'past' },
    // An empty Zone name, a known City.
    { id: 'evt_280', type: 'drink', date: '2027-06-20T21:00:00Z', zone: { id: 5, name: '', city: paris }, booked: 7, capacity: 8, status: 'upcoming' },
    // A Zone with no City.
    { id: 'evt_530', type: 'drink', date: '2027-04-13T16:30:00Z', zone: { id: 10, name: 'Malasaña', city: null }, booked: 3, capacity: 10, status: 'upcoming' },
    // No Zone at all.
    { id: 'evt_1147', type: 'dinner', date: '2025-02-05T20:00:00Z', zone: null, booked: 5, capacity: 10, status: 'past' },
  ],
  NOW,
);
const [complete, cityOnly, zoneOnly, neither] = events;
const ids = (list: typeof events) => list.map((event) => event.id);

describe('locationLabel shows each part of the location that the Feed gives', () => {
  test('Zone and City', () => {
    expect(locationLabel(complete.zone, complete.city)).toBe('Le Marais, Paris');
  });

  test('a City with no Zone gives the City', () => {
    expect(locationLabel(cityOnly.zone, cityOnly.city)).toBe('Paris');
  });

  test('a Zone with no City gives the Zone', () => {
    expect(locationLabel(zoneOnly.zone, zoneOnly.city)).toBe('Malasaña');
  });

  test('"Location TBA" only when the Feed gives no Zone and no City', () => {
    expect(locationLabel(neither.zone, neither.city)).toBe('Location TBA');
    expect(locationLabel(neither.zone, neither.city, neither.country)).toBe('Location TBA');
  });

  test('the Event screen adds the Country when the Feed gives it', () => {
    expect(locationLabel(complete.zone, complete.city, complete.country)).toBe('Le Marais, Paris, France');
    expect(locationLabel(cityOnly.zone, cityOnly.city, cityOnly.country)).toBe('Paris, France');
    expect(locationLabel(zoneOnly.zone, zoneOnly.city, zoneOnly.country)).toBe('Malasaña');
  });
});

describe('search and filters use the part that exists', () => {
  test('search finds an Event by its City with no Zone, and by its Zone with no City', () => {
    expect(ids(search(events, 'paris drink'))).toEqual(['evt_280']);
    expect(ids(search(events, 'malasana'))).toEqual(['evt_530']);
  });

  test('the City filter keeps an Event with a City and no Zone; an Event with no City is in no City', () => {
    expect(ids(withFilters(events, { ...NO_FILTERS, city: 1 }))).toEqual(['evt_777', 'evt_280']);
    expect(cityOptions(events)).toEqual([{ id: 1, name: 'Paris' }]);
    expect(ids(withFilters(events, NO_FILTERS))).toContain('evt_530');
  });
});
