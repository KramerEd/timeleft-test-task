/**
 * The location of an Event, from the parts that the Feed gives: Zone, City and, on the Event screen, Country.
 * "Location TBA" only when it gives none. One rule for the Event card, the Event screen and the share message.
 */
export function locationLabel(...parts: (string | null)[]): string {
  return parts.filter(Boolean).join(', ') || 'Location TBA';
}
