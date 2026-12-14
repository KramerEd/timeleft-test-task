import { QueryClient, useQuery } from '@tanstack/react-query';

import { normalise, soonestFirst, type Event } from '@/domain/events';
import { wallClockNow } from '@/domain/eventTime';

const FEED_URL = 'https://cdn.timeleft.com/frontend-tech-test/mobile-events.json';

async function fetchEvents(): Promise<Event[]> {
  const response = await fetch(FEED_URL);
  if (!response.ok) throw new Error(`The Feed answered ${response.status}`);
  const feed = await response.json();
  if (!Array.isArray(feed)) throw new Error('The Feed is not a list');
  return normalise(feed, wallClockNow()).sort(soonestFirst);
}

/** The one cache of the app. It lives here, not in the layout, so a test can clear it between cases. */
export const queryClient = new QueryClient();

const eventsQuery = { queryKey: ['events'], queryFn: fetchEvents };

/** All Events of the Feed, soonest first. One cache entry for every screen. */
export function useEvents() {
  return useQuery(eventsQuery);
}

/** The loaded Feed, for the filter sheet. It opens over the list, so it must not refetch the list behind it. */
export function useLoadedEvents() {
  return useQuery({ ...eventsQuery, staleTime: Infinity });
}

/** One Event, from the cache entry of `useEvents`. `data` is `undefined` for an unknown id. */
export function useEvent(id: string) {
  return useQuery({
    ...eventsQuery,
    // A loaded Feed stays as it is: opening an Event must not refetch the list behind it.
    staleTime: Infinity,
    select: (events) => events.find((event) => event.id === id),
  });
}
