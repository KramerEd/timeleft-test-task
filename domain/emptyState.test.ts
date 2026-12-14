import { emptyState } from './emptyState';
import { NO_FILTERS, type Filters } from './filters';

const DINNER: Filters = { ...NO_FILTERS, type: 'dinner' };
const PARIS: Filters = { ...NO_FILTERS, city: 1 };

describe('emptyState', () => {
  test('a search with no result offers "Clear search" and names the query', () => {
    expect(emptyState('qqqq', NO_FILTERS, 'all', 0)).toEqual({ text: 'No Events match "qqqq".', actions: ['clear-search'] });
  });

  test('an Event type or a City with no result offers "Clear filters"', () => {
    const expected = { text: 'No Events match the filters.', actions: ['clear-filters'] };
    expect(emptyState('', DINNER, 'all', 0)).toEqual(expected);
    expect(emptyState('', PARIS, 'all', 0)).toEqual(expected);
  });

  test('a search and a filter with no result offer both actions', () => {
    expect(emptyState('qqqq', DINNER, 'all', 0)).toEqual({
      text: 'No Events match "qqqq" and the filters.',
      actions: ['clear-search', 'clear-filters'],
    });
  });

  test('a Status with no Events offers "Show all" and names the Status', () => {
    expect(emptyState('', NO_FILTERS, 'live', 148)).toEqual({ text: 'No live Events.', actions: ['show-all'] });
  });

  test('the Status selection does not hide a search or a filter that has no result under "All" either', () => {
    expect(emptyState('qqqq', NO_FILTERS, 'upcoming', 0).actions).toEqual(['clear-search']);
    expect(emptyState('', DINNER, 'live', 0).actions).toEqual(['clear-filters']);
    expect(emptyState('qqqq', PARIS, 'past', 0).actions).toEqual(['clear-search', 'clear-filters']);
  });

  test('a search or a filter that has Events under another Status offers "Show all"', () => {
    expect(emptyState('paris', NO_FILTERS, 'live', 12)).toEqual({ text: 'No live Events match "paris".', actions: ['show-all'] });
    expect(emptyState('paris', DINNER, 'cancelled', 3)).toEqual({
      text: 'No cancelled Events match "paris" and the filters.',
      actions: ['show-all'],
    });
  });

  test('a blank query and the sort order are no cause', () => {
    expect(emptyState('  ', { ...NO_FILTERS, sort: 'seats' }, 'live', 5)).toEqual({ text: 'No live Events.', actions: ['show-all'] });
    expect(emptyState(' qqqq ', NO_FILTERS, 'all', 0).text).toBe('No Events match "qqqq".');
  });

  test('an empty Feed offers no action', () => {
    expect(emptyState('', NO_FILTERS, 'all', 0)).toEqual({ text: 'No Events.', actions: [] });
    expect(emptyState('', NO_FILTERS, 'upcoming', 0)).toEqual({ text: 'No Events.', actions: [] });
  });
});
