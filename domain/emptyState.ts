import { activeCount, type Filters } from './filters';
import type { StatusFilter } from './summary';

export type EmptyAction = 'clear-search' | 'clear-filters' | 'show-all';

/**
 * What an empty list says and offers. `narrowedCount` is the number of Events that pass the search and the filters,
 * before the Status selection: above 0, the Status selection is the cause, so "Show all" brings Events back.
 */
export function emptyState(
  query: string,
  filters: Filters,
  selected: StatusFilter,
  narrowedCount: number,
): { text: string; actions: EmptyAction[] } {
  const word = query.trim();
  const hasFilters = activeCount(filters) > 0;
  const causes = [word && `"${word}"`, hasFilters && 'the filters'].filter(Boolean).join(' and ');
  const match = causes && ` match ${causes}`;
  if (narrowedCount > 0) return { text: `No ${selected} events${match}.`, actions: ['show-all'] };
  const actions: EmptyAction[] = [];
  if (word) actions.push('clear-search');
  if (hasFilters) actions.push('clear-filters');
  return { text: `No events${match}.`, actions };
}
