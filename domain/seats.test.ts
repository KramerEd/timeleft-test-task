import { seatMarks } from './seats';

// Made up: seat numbers chosen for each rule.
const marks = (booked: number | null, capacity: number | null, status: 'upcoming' | 'past' | 'cancelled' = 'upcoming') =>
  seatMarks({
    status,
    booked,
    capacity,
    availability: booked === null || !capacity ? null : Math.max(0, capacity - booked),
  });

test('up to 10 seats, one mark per seat', () => {
  expect(marks(6, 10)).toEqual({ filled: 6, total: 10 });
  expect(marks(2, 6)).toEqual({ filled: 2, total: 6 });
});

test('above 10 seats, 10 marks show the share that is Booked', () => {
  expect(marks(5, 20)).toEqual({ filled: 3, total: 10 });
  expect(marks(40, 50)).toEqual({ filled: 8, total: 10 });
});

test('nothing Booked gives no filled mark', () => {
  expect(marks(0, 30)).toEqual({ filled: 0, total: 10 });
});

test('a Full Event fills every mark, also when Booked exceeds Capacity', () => {
  expect(marks(20, 20)).toEqual({ filled: 10, total: 10 });
  expect(marks(12, 8)).toEqual({ filled: 8, total: 8 });
});

test('one seat left at a large Capacity keeps one hollow mark', () => {
  expect(marks(49, 50)).toEqual({ filled: 9, total: 10 });
});

test('one seat Booked at a large Capacity keeps one filled mark', () => {
  expect(marks(1, 50)).toEqual({ filled: 1, total: 10 });
});

test('no marks for an unknown Availability, a past Event or a cancelled Event', () => {
  expect(marks(null, 20)).toBeNull();
  expect(marks(5, null)).toBeNull();
  expect(marks(5, 20, 'past')).toBeNull();
  expect(marks(5, 20, 'cancelled')).toBeNull();
});
