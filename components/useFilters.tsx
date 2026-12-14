import { createContext, use, useState, type ReactNode } from 'react';

import { NO_FILTERS, type Filters } from '@/domain/filters';

const FiltersContext = createContext<[Filters, (filters: Filters) => void] | null>(null);

/** Holds the choices of the filter sheet. The sheet is a route of its own, so it cannot take them as props. */
export function FiltersProvider({ children }: { children: ReactNode }) {
  return <FiltersContext value={useState(NO_FILTERS)}>{children}</FiltersContext>;
}

/** The filters and their setter, for the Events list and the filter sheet. */
export function useFilters() {
  const filters = use(FiltersContext);
  if (!filters) throw new Error('useFilters needs a FiltersProvider above it');
  return filters;
}
