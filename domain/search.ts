import type { Event } from './events';

/** Lower case, no accents: "Zürich" and "ZURICH" both give "zurich". */
function fold(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

// Every shape of apostrophe a keyboard gives: straight, typographic, backtick, acute, modifier letter.
const APOSTROPHES = /['’‘`´ʼ]/g;

/** The words of a folded text. Punctuation splits words; an apostrophe folds away: "presqu'ile" gives "presquile". */
function wordsOf(folded: string): string[] {
  return folded
    .replace(APOSTROPHES, '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

/** True when `a` becomes `b` with one mistake: one wrong, missing or extra letter, or two neighbour letters swapped. */
function oneMistakeApart(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) start += 1;
  // A swap: the two letters at the first difference trade places, and the rest is equal.
  if (a.length === b.length && a[start] === b[start + 1] && a[start + 1] === b[start] && a.slice(start + 2) === b.slice(start + 2)) {
    return true;
  }
  // After the first difference the rest must be equal: skip one letter of the longer word, or one of each.
  const restA = a.slice(start + (a.length >= b.length ? 1 : 0));
  const restB = b.slice(start + (b.length >= a.length ? 1 : 0));
  return restA === restB;
}

/** The words of an Event that a query word can match. "Presqu'île" counts as "presquile" and as "presqu" and "ile". */
function searchWords(event: Event): string[] {
  const text = fold(`${event.type} ${event.zone ?? ''} ${event.city ?? ''}`);
  return [...wordsOf(text), ...wordsOf(text.replace(APOSTROPHES, ' '))];
}

/**
 * The Events that match the query. Each word of the query must match a word of the Event type, the Zone or the City
 * as the start of that word. A query word of 4 letters or more that starts no word of any Event is read as a typo:
 * it matches a whole word with one mistake. So "brun" finds brunch and not "run". A blank query keeps all Events.
 */
export function search(events: Event[], query: string): Event[] {
  const queryWords = wordsOf(fold(query));
  if (queryWords.length === 0) return events;
  const words = events.map(searchWords);
  const matchers = queryWords.map((queryWord) => {
    const starts = (word: string) => word.startsWith(queryWord);
    if (queryWord.length < 4 || words.some((eventWords) => eventWords.some(starts))) return starts;
    return (word: string) => oneMistakeApart(queryWord, word);
  });
  return events.filter((_, index) => matchers.every((matches) => words[index].some(matches)));
}
