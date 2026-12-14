import type { Event } from './events';

/**
 * The two parts of the invitation sentence "<Event type> in <Zone>, <City>".
 * `where` is `null` when the Feed gives no Zone and no City; the row then shows "Location TBA".
 */
export function invitation({ type, zone, city }: Pick<Event, 'type' | 'zone' | 'city'>): { what: string; where: string | null } {
  return {
    // "Other in Bastille" is not a sentence, so an Event with no Event type reads "Event in Bastille".
    what: type === 'Other' ? 'Event' : type[0].toUpperCase() + type.slice(1),
    where: [zone, city].filter(Boolean).join(', ') || null,
  };
}

/** The sentence as one string, for a place that cannot style its parts. No place gives "Dinner · Location TBA". */
export function invitationSentence(event: Pick<Event, 'type' | 'zone' | 'city'>, country: string | null = null): string {
  const { what, where } = invitation(event);
  return where ? `${what} in ${[where, country].filter(Boolean).join(', ')}` : `${what} · Location TBA`;
}
