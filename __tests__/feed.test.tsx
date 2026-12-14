import { act, cleanup, fireEvent, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import { router } from 'expo-router';

import { queryClient } from '@/components/useEvents';
import type { FeedRecord } from '@/domain/events';

// The real routes with a controlled Feed: these tests prove what the live Feed cannot show.
// Every record is made up (`evt_x_...`), with Event times far from any clock.
// A Skia canvas does not draw under Jest, and the intro is not what these tests are about.
jest.mock('@/components/Intro', () => ({ Intro: () => null }));

const paris = { id: 1, name: 'Paris', country: { id: 1, name: 'France' } };
const zurich = { id: 10, name: 'Zürich', country: { id: 6, name: 'Switzerland' } };
const dinner = (booked: number): FeedRecord => ({ id: 'evt_x_dinner', type: 'dinner', date: '2099-06-01T19:00:00Z', zone: { id: 5, name: 'Le Marais', city: paris }, booked, capacity: 10, status: 'upcoming' });
const run: FeedRecord = { id: 'evt_x_run', type: 'run', date: '2001-06-01T07:00:00Z', zone: { id: 25, name: 'Altstadt', city: zurich }, booked: 2, capacity: 10, status: 'past' };
const bigDinner: FeedRecord = { id: 'evt_x_big_dinner', type: 'dinner', date: '2099-07-01T19:00:00Z', zone: { id: 5, name: 'Le Marais', city: paris }, booked: 1, capacity: 60, status: 'upcoming' };
const live: FeedRecord = { id: 'evt_x_live', type: 'drink', date: '2099-06-01T18:00:00Z', zone: { id: 25, name: 'Altstadt', city: zurich }, booked: 4, capacity: 12, status: 'live' };

const fetchMock = jest.fn();
const feedIs = (records: unknown) => fetchMock.mockImplementation(async () => ({ ok: true, status: 200, json: async () => records }));
const feedFails = () => fetchMock.mockImplementation(async () => { throw new Error('Network request failed'); });
// Lets the request and the render that follows it finish. `renderRouter` turns fake timers on.
const settle = () => act(() => jest.advanceTimersByTimeAsync(100));
const text = (id: string) => screen.getByTestId(id).props.children;
// The ids of the cards in the list, in the order of the ids: the list recycles its rows, so the tree does not hold the sort order.
const cards = () => screen.getAllByTestId(/^event-card-[^-]+$/).map((card) => card.props.testID.replace('event-card-', '')).sort();
const pull = async () => {
  await fireEvent(screen.getByTestId('events-list'), 'refresh');
  await settle();
};

beforeAll(() => {
  // In the app a failed request is tried three more times, over about 7 seconds. That is the library's rule, not ours,
  // and 7 seconds of fake time with a list on the screen is slow. So the tests report a failure at once.
  queryClient.setDefaultOptions({ queries: { retry: false } });
});
beforeEach(() => {
  globalThis.fetch = fetchMock;
});
afterEach(async () => {
  // Unmount first: a mounted screen would fetch again as soon as the cache is empty.
  await cleanup();
  queryClient.clear();
  fetchMock.mockReset();
});

test('a refresh brings new Availability to the card and the Event screen; a failed refresh keeps the list and the selection', async () => {
  // 1. The first Feed: 7 seats left.
  feedIs([dinner(3), run, bigDinner]);
  await renderRouter('./app');
  await waitFor(() => expect(text('event-card-evt_x_dinner-availability')).toBe('7 seats left'));

  // The selection that a refresh must keep: search, Status, Event type and sort order.
  await fireEvent.changeText(screen.getByTestId('search-input'), 'paris');
  await fireEvent.press(screen.getByTestId('status-chip-all'));
  await fireEvent.press(screen.getByTestId('filters-button'));
  await fireEvent.press(screen.getByTestId('type-option-dinner'));
  await fireEvent.press(screen.getByTestId('sort-option-seats'));
  await fireEvent.press(screen.getByTestId('filters-done'));
  const selection = () => ({
    query: screen.getByTestId('search-input').props.value,
    all: screen.getByTestId('status-chip-all').props.accessibilityState.selected,
    filters: screen.getByTestId('filters-button').props.accessibilityLabel,
    cards: cards(),
  });
  const before = { query: 'paris', all: true, filters: 'Filters, 1 active', cards: ['evt_x_big_dinner', 'evt_x_dinner'] };
  await waitFor(() => expect(selection()).toEqual(before));

  // 2-4. The next Feed has 3 seats left. The card shows it after a pull.
  feedIs([dinner(7), run, bigDinner]);
  await pull();
  expect(fetchMock).toHaveBeenCalledTimes(2);
  expect(text('event-card-evt_x_dinner-availability')).toBe('3 seats left');
  expect(screen.queryByTestId('events-refresh-error')).toBeNull();

  // 5. The Event screen shows the same numbers, with no request of its own.
  await fireEvent.press(screen.getByTestId('event-card-evt_x_dinner'));
  await waitFor(() => expect(text('event-availability')).toBe('3 seats left'));
  expect(text('event-booked')).toBe('7 of 10 booked');
  expect(fetchMock).toHaveBeenCalledTimes(2);
  await act(async () => router.back());

  // 6-8. The next refresh fails: the cards stay, with the last numbers, and a message says so.
  feedFails();
  await pull();
  expect(screen.getByTestId('events-refresh-error')).toBeTruthy();
  expect(screen.queryByTestId('events-error')).toBeNull();
  expect(text('event-card-evt_x_dinner-availability')).toBe('3 seats left');

  // 9. Search, Status, filter and sort order are as before.
  expect(selection()).toEqual(before);
  await fireEvent.press(screen.getByTestId('filters-button'));
  expect(screen.getByTestId('type-option-dinner').props.accessibilityState.selected).toBe(true);
  expect(screen.getByTestId('sort-option-seats').props.accessibilityState.selected).toBe(true);
  await fireEvent.press(screen.getByTestId('filters-done'));

  // Recovery: a refresh that works takes the message away.
  feedIs([dinner(8), run, bigDinner]);
  await pull();
  expect(screen.queryByTestId('events-refresh-error')).toBeNull();
  expect(text('event-card-evt_x_dinner-availability')).toBe('2 seats left');
});

test('a failed first load shows the error; "Try again" loads the list', async () => {
  feedFails();
  await renderRouter('./app');
  await settle();
  expect(screen.getByTestId('events-error')).toBeTruthy();
  expect(screen.queryByTestId('status-chip-all')).toBeNull();

  feedIs([dinner(3)]);
  await fireEvent.press(screen.getByTestId('events-retry'));
  await waitFor(() => expect(text('event-card-evt_x_dinner-availability')).toBe('7 seats left'));
  expect(screen.queryByTestId('events-error')).toBeNull();
});

test('a Feed that is not a list, or an HTTP error, is a failed load', async () => {
  feedIs({ message: 'not a list' });
  await renderRouter('./app');
  await settle();
  expect(screen.getByTestId('events-error')).toBeTruthy();

  fetchMock.mockImplementation(async () => ({ ok: false, status: 503, json: async () => [] }));
  await fireEvent.press(screen.getByTestId('events-retry'));
  await settle();
  expect(screen.getByTestId('events-error')).toBeTruthy();
});

test('a refresh that returns no Events shows the empty state, and the next refresh brings them back', async () => {
  feedIs([dinner(3)]);
  await renderRouter('./app');
  await waitFor(() => expect(screen.getByTestId('event-card-evt_x_dinner')).toBeTruthy());

  feedIs([]);
  await pull();
  expect(screen.getByTestId('events-empty')).toBeTruthy();
  expect(screen.queryByTestId('event-card-evt_x_dinner')).toBeNull();
  expect(screen.getByTestId('status-chip-all').props.accessibilityLabel).toBe('All, 0 Events');

  feedIs([dinner(3)]);
  await pull();
  expect(screen.getByTestId('event-card-evt_x_dinner')).toBeTruthy();
});

test('a live Event from the Feed is counted as live and shows its seats', async () => {
  feedIs([dinner(3), live, run]);
  await renderRouter('./app');
  await waitFor(() => expect(screen.getByTestId('status-chip-live').props.accessibilityLabel).toBe('Live, 1 Events'));

  await fireEvent.press(screen.getByTestId('status-chip-live'));
  await waitFor(() => expect(cards()).toEqual(['evt_x_live']));
  expect(text('event-card-evt_x_live-availability')).toBe('8 seats left');
  expect(screen.getByTestId('event-card-evt_x_live-bar')).toBeTruthy();

  await fireEvent.press(screen.getByTestId('event-card-evt_x_live'));
  await waitFor(() => expect(text('event-status')).toBe('live'));
  expect(text('event-availability')).toBe('8 seats left');
});

test('a shared link with a failed Feed shows the error with a retry; the retry shows the Event', async () => {
  feedFails();
  await renderRouter('./app', { initialUrl: '/event/evt_x_dinner' });
  await settle();
  expect(screen.getByTestId('event-error')).toBeTruthy();

  feedIs([dinner(3)]);
  await fireEvent.press(screen.getByTestId('event-retry'));
  await waitFor(() => expect(text('event-availability')).toBe('7 seats left'));
  expect(screen.queryByTestId('event-error')).toBeNull();
});

test('a shared link to an id that the Feed does not have shows "Event not found"', async () => {
  feedIs([dinner(3)]);
  await renderRouter('./app', { initialUrl: '/event/evt_x_gone' });
  await waitFor(() => expect(screen.getByTestId('event-not-found')).toBeTruthy());
});
