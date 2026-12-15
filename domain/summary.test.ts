import { normalise } from './events';
import { summarise, withStatus } from './summary';

// Every record below is copied from the Feed (2026-12-14), field by field.
const NOW = Date.parse('2026-12-14T12:00:00Z');
const paris = { id: 1, name: 'Paris', country: { id: 1, name: 'France' } };

const events = normalise(
  [
    { id: 'evt_777', type: 'run', date: '2025-01-01T07:00:00Z', zone: { id: 5, name: 'Le Marais', city: paris }, booked: 6, capacity: 10, status: 'past' },
    // evt_653 has no status key and its Event time has passed: the fallback rule makes it past.
    { id: 'evt_653', type: 'drink', date: '2026-07-11T21:30:00Z', zone: { id: 7, name: 'Croix-Rousse', city: { id: 2, name: 'Lyon', country: { id: 1, name: 'France' } } }, booked: 30, capacity: 60 },
    // evt_845 has a null status and a future Event time: the fallback rule makes it upcoming.
    { id: 'evt_845', type: 'drink', date: '2028-04-12T16:00:00Z', zone: { id: 1, name: '11th', city: paris }, booked: 15, capacity: 60, status: null },
    { id: 'evt_329', type: 'run', date: '2025-08-14T07:00:00Z', zone: { id: 1, name: '11th', city: paris }, booked: 5, capacity: 12, status: 'cancelled' },
  ],
  NOW,
);

test('summarise counts all Events and the Events per Status', () => {
  expect(summarise(events)).toEqual({ all: 4, upcoming: 1, live: 0, past: 2, cancelled: 1 });
});

test('summarise of no Events gives a count of 0 for every chip', () => {
  expect(summarise([])).toEqual({ all: 0, upcoming: 0, live: 0, past: 0, cancelled: 0 });
});

test('withStatus keeps the Events of the selected Status, and "all" keeps every Event', () => {
  expect(withStatus(events, 'past').map((event) => event.id)).toEqual(['evt_777', 'evt_653']);
  expect(withStatus(events, 'live')).toEqual([]);
  expect(withStatus(events, 'all')).toBe(events);
});
