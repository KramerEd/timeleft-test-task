import { FlashList, type FlashListRef } from '@shopify/flash-list';
import { useNavigation } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EventCard } from '@/components/EventCard';
import { FilterSheet } from '@/components/FilterSheet';
import { FILTERS_BUTTON_ROOM, FiltersButton } from '@/components/FiltersButton';
import { SearchField } from '@/components/SearchField';
import { StatusChips } from '@/components/StatusChips';
import { Text } from '@/components/Text';
import { TextButton } from '@/components/TextButton';
import { space, useColors } from '@/constants/theme';
import { useEvents } from '@/components/useEvents';
import { emptyState, type EmptyAction } from '@/domain/emptyState';
import type { Event } from '@/domain/events';
import { activeCount, NO_FILTERS, sorted, withFilters } from '@/domain/filters';
import { search } from '@/domain/search';
import { summarise, withStatus, type StatusFilter } from '@/domain/summary';

export function EventList() {
  const { data, isPending, isLoadingError, isRefetchError, isRefetching, refetch } = useEvents();
  const [selected, setSelected] = useState<StatusFilter>('upcoming');
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(NO_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const list = useRef<FlashListRef<Event>>(null);
  const colors = useColors();

  // On iOS the list lies under the native header, so the blur of the header has content to work on.
  // The room for the header is padding, not an inset: the top of the list stays at 0, where FlashList scrolls to.
  const header = useHeaderHeight();
  const under = Platform.OS === 'ios' ? header : 0;
  // On iOS the tab bar floats over the screen, so the Filters button stands on its line. On Android the screen ends above the bar.
  const insets = useSafeAreaInsets();
  const buttonBottom = Platform.OS === 'ios' ? insets.bottom : space.lg;

  // A new selection, search, filter or sort order starts at the top. A scroll, not a `key`: a key rebuilds every card on each keystroke (#37).
  useEffect(() => {
    list.current?.scrollToTop();
  }, [selected, query, filters]);

  // A tap on the tab returns the list to the top. iOS does it in the native tab bar; Android gets the event here.
  const navigation = useNavigation();
  useEffect(() => {
    if (Platform.OS === 'ios') return;
    return navigation.getParent()?.addListener('tabPress' as never, () => list.current?.scrollToTop({ animated: true }));
  }, [navigation]);

  if (isPending) {
    return (
      <View testID="events-loading" style={styles.state}>
        <ActivityIndicator color={colors.secondary} accessibilityLabel="Loading events" />
      </View>
    );
  }
  // A failed refresh keeps the old list, so only a failed first load takes the screen.
  if (isLoadingError) {
    return (
      <View testID="events-error" style={styles.state}>
        <Text>Could not load events.</Text>
        <TextButton testID="events-retry" title="Try again" onPress={() => refetch()} />
      </View>
    );
  }
  // The Summary follows the search, the Event type and the City, but not the selected Status.
  const narrowed = withFilters(search(data, query), filters);
  const shown = sorted(withStatus(narrowed, selected), filters.sort);
  const empty = emptyState(query, filters, selected, narrowed.length);
  const act: Record<EmptyAction, () => void> = {
    'clear-search': () => setQuery(''),
    'clear-filters': () => setFilters(NO_FILTERS),
    'show-all': () => setSelected('all'),
  };
  return (
    <View style={styles.screen}>
      <FlashList
        ref={list}
        testID="events-list"
        contentInsetAdjustmentBehavior="never"
        scrollIndicatorInsets={{ top: under }}
        progressViewOffset={under}
        // By default FlashList holds the visible card in place when the data changes, so "All" would open in the middle of the list.
        maintainVisibleContentPosition={{ disabled: true }}
        data={shown}
        refreshing={isRefetching}
        onRefresh={() => refetch()}
        ListHeaderComponent={
          <>
            <SearchField value={query} onChange={setQuery} />
            <StatusChips summary={summarise(narrowed)} selected={selected} onSelect={setSelected} />
            {isRefetchError && <RefreshError />}
          </>
        }
        // The empty state lives in the list, so a pull and the refresh message still work with no Events.
        ListEmptyComponent={
          <View testID="events-empty" style={styles.empty}>
            <Text style={styles.cause}>{empty.text}</Text>
            {empty.actions.map((action) => (
              <TextButton key={action} {...EMPTY_ACTIONS[action]} onPress={act[action]} />
            ))}
          </View>
        }
        // Lets the empty state fill the list, so a pull works on the whole area.
        contentContainerStyle={[styles.content, { paddingTop: under, paddingBottom: buttonBottom + FILTERS_BUTTON_ROOM }]}
        // Android fades the scroll indicator after the first layout; an Argent idle wait reads the fade as a loading screen.
        persistentScrollbar
        // A drag hides the keyboard, so it does not cover the cards.
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        keyExtractor={(event) => event.id}
        renderItem={({ item }) => <EventCard event={item} />}
      />
      <FiltersButton count={activeCount(filters)} bottom={buttonBottom} onPress={() => setFiltersOpen(true)} />
      <FilterSheet events={data} value={filters} onChange={setFilters} open={filtersOpen} onClose={() => setFiltersOpen(false)} />
    </View>
  );
}

// `events-empty-clear` is older than the other two ids; issue #36 keeps it.
const EMPTY_ACTIONS: Record<EmptyAction, { testID: string; title: string }> = {
  'clear-search': { testID: 'events-empty-clear-search', title: 'Clear search' },
  'clear-filters': { testID: 'events-empty-clear', title: 'Clear filters' },
  'show-all': { testID: 'events-empty-show-all', title: 'Show all' },
};

function RefreshError() {
  return (
    <Text testID="events-refresh-error" accessibilityRole="alert" variant="label" tone="secondary" style={styles.refreshError}>
      Could not refresh. This list may be out of date.
    </Text>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  state: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space.md },
  // At the top, not centred: the keyboard covers the centre of the list while the user types a search.
  empty: { flex: 1, alignItems: 'center', gap: space.sm, paddingTop: space.xxl + space.lg, paddingHorizontal: space.xl },
  cause: { textAlign: 'center' },
  content: { flexGrow: 1 },
  refreshError: { padding: space.md, textAlign: 'center' },
});
