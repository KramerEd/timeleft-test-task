import { useQuery } from '@tanstack/react-query';

import { normalise, soonestFirst, type Event } from '@/domain/events';

const FEED_URL = 'https://cdn.timeleft.com/frontend-tech-test/mobile-events.json';

async function fetchEvents(): Promise<Event[]> {
  const response = await fetch(FEED_URL);
  if (!response.ok) throw new Error(`The Feed answered ${response.status}`);
  const feed = await response.json();
  if (!Array.isArray(feed)) throw new Error('The Feed is not a list');
  return normalise(feed, Date.now()).sort(soonestFirst);
}

/** All Events of the Feed, soonest first. One cache entry for every screen. */
export function useEvents() {
  return useQuery({ queryKey: ['events'], queryFn: fetchEvents });
}
