import { normalise } from './events';
import { search } from './search';

// evt_777, evt_536 and evt_845 are copied from the Feed (2026-12-14). The other records are made up: their ids are not `evt_<number>`,
// so the Feed cannot have them. Each pairs an Event type, a Zone and a City that the Feed has.
const NOW = Date.parse('2026-12-14T12:00:00Z');
const france = { id: 1, name: 'France' };
const paris = { id: 1, name: 'Paris', country: france };

const events = normalise(
  [
    { id: 'evt_777', type: 'run', date: '2025-01-01T07:00:00Z', zone: { id: 5, name: 'Le Marais', city: paris }, booked: 6, capacity: 10, status: 'past' },
    { id: 'evt_536', type: 'dinner', date: '2025-01-25T17:00:00Z', zone: { id: 25, name: 'Altstadt', city: { id: 10, name: 'Zürich', country: { id: 6, name: 'Switzerland' } } }, booked: 3, capacity: 8, status: 'past' },
    { id: 'evt_845', type: 'drink', date: '2028-04-12T16:00:00Z', zone: { id: 1, name: '11th', city: paris }, booked: 15, capacity: 60, status: null },
    { id: 'evt_113p', type: 'dinner', date: '2027-09-26T18:00:00Z', zone: { id: 4, name: 'Rive Gauche', city: paris }, booked: 16, capacity: 60, status: 'upcoming' },
    { id: 'evt_sp', type: 'brunch', date: '2027-01-01T10:00:00Z', zone: { id: 14, name: 'Vila Madalena', city: { id: 5, name: 'São Paulo', country: { id: 3, name: 'Brazil' } } }, booked: 1, capacity: 8, status: 'upcoming' },
    { id: 'evt_mal', type: 'drink', date: '2027-01-02T10:00:00Z', zone: { id: 9, name: 'Malasaña', city: { id: 3, name: 'Madrid', country: { id: 2, name: 'Spain' } } }, booked: 1, capacity: 8, status: 'upcoming' },
    { id: 'evt_lyon', type: 'run', date: '2027-01-03T10:00:00Z', zone: { id: 6, name: "Presqu'île", city: { id: 2, name: 'Lyon', country: france } }, booked: 1, capacity: 8, status: 'upcoming' },
    { id: 'evt_krk', type: 'dinner', date: '2027-01-04T10:00:00Z', zone: { id: 30, name: 'Stare Miasto', city: { id: 12, name: 'Kraków', country: { id: 8, name: 'Poland' } } }, booked: 1, capacity: 8, status: 'upcoming' },
    // An Incomplete Event: no Zone and no City.
    { id: 'evt_none', type: 'dinner', date: '2027-01-05T10:00:00Z', zone: null, booked: 1, capacity: 8, status: 'upcoming' },
  ],
  NOW,
);

const found = (query: string) => search(events, query).map((event) => event.id).sort();

test.each([
  ['ZURICH', ['evt_536']],
  ['zurich', ['evt_536']],
  ['zurick', ['evt_536']],
  ['Sao Paulo', ['evt_sp']],
  ['malasana', ['evt_mal']],
  ['presqu ile', ['evt_lyon']],
  ['dinner paris', ['evt_113p']],
  ['krakow', ['evt_krk']],
  ['qqqq', []],
])('search "%s" finds %j', (query, ids) => {
  expect(found(query)).toEqual(ids);
});

test('an empty or blank query keeps all Events, in the same order', () => {
  expect(search(events, '')).toEqual(events);
  expect(search(events, '   ')).toEqual(events);
});

test('a word of 3 letters gets no fuzzy match', () => {
  expect(found('run')).toEqual(['evt_777', 'evt_lyon']);
  expect(found('rum')).toEqual([]);
});

test('a word matches the start of a word, not the middle', () => {
  // "brunch" holds "run", and "Presqu'île" holds "ile".
  expect(found('run')).not.toContain('evt_sp');
  expect(found('unch')).toEqual([]);
  // "brun" starts "brunch", so it is not read as a typo of "run".
  expect(found('brun')).toEqual(['evt_sp']);
  expect(found('mad')).toEqual(['evt_mal', 'evt_sp']);
});

test.each(["Presqu'île", 'Presqu’île', "Presqu'ile", 'presqu`ile', 'presquile', 'presqu ile', 'PRESQU ILE lyon'])(
  'an apostrophe of any shape, or none, finds the Zone: "%s"',
  (query) => {
    expect(found(query)).toEqual(['evt_lyon']);
  },
);

test('other punctuation splits words', () => {
  expect(found('dinner, paris')).toEqual(['evt_113p']);
  expect(found('rive-gauche')).toEqual(['evt_113p']);
});

test('a word of 4 or more letters matches with two neighbour letters swapped', () => {
  expect(found('zuirch')).toEqual(['evt_536']);
  expect(found('dinenr paris')).toEqual(['evt_113p']);
  // A swap and a wrong letter are two mistakes.
  expect(found('zuirck')).toEqual([]);
  // 3 letters: no swap.
  expect(found('rnu')).toEqual([]);
});

test('a word of 4 or more letters matches a whole word with one wrong, missing or extra letter', () => {
  expect(found('zurch')).toEqual(['evt_536']);
  expect(found('zuricch')).toEqual(['evt_536']);
  // Two wrong letters do not match.
  expect(found('zurikk')).toEqual([]);
});

test('a word matches the start of a word of the Event type, the Zone or the City', () => {
  expect(found('mara')).toEqual(['evt_777']);
  expect(found('par')).toEqual(['evt_113p', 'evt_777', 'evt_845']);
});

test('the accents of the query fold too', () => {
  expect(found('zürich')).toEqual(['evt_536']);
  expect(found('PÁRIS dinner')).toEqual(['evt_113p']);
});
