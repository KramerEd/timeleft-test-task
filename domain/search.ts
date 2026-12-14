import type { Event } from './events';

/** Lower case, no accents: "Zürich" and "ZURICH" both give "zurich". */
function fold(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/** True when `a` becomes `b` with at most one wrong, missing or extra letter. */
function oneLetterApart(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) start += 1;
  // After the first difference the rest must be equal: skip one letter of the longer word, or one of each.
  const restA = a.slice(start + (a.length >= b.length ? 1 : 0));
  const restB = b.slice(start + (b.length >= a.length ? 1 : 0));
  return restA === restB;
}

/**
 * The Events that match the query. Each word of the query must match the Event type, the Zone or the City:
 * as a substring, or (4 letters or more) as a whole word with one wrong letter. A blank query keeps all Events.
 */
export function search(events: Event[], query: string): Event[] {
  const queryWords = fold(query).split(/\s+/).filter(Boolean);
  if (queryWords.length === 0) return events;
  return events.filter((event) => {
    const text = fold(`${event.type} ${event.zone ?? ''} ${event.city ?? ''}`);
    const words = text.split(/[^a-z0-9]+/).filter(Boolean);
    return queryWords.every(
      (queryWord) =>
        text.includes(queryWord) ||
        (queryWord.length >= 4 && words.some((word) => oneLetterApart(queryWord, word))),
    );
  });
}
