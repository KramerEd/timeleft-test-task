import { FlashList } from '@shopify/flash-list';
import { useState } from 'react';
import { ActivityIndicator, Button, StyleSheet } from 'react-native';

import { EventCard } from '@/components/EventCard';
import { SearchField } from '@/components/SearchField';
import { StatusChips } from '@/components/StatusChips';
import { Text, View } from '@/components/Themed';
import { useEvents } from '@/components/useEvents';
import { search } from '@/domain/search';
import { summarise, withStatus, type StatusFilter } from '@/domain/summary';

export function EventList() {
  const { data, isPending, isError, refetch } = useEvents();
  const [selected, setSelected] = useState<StatusFilter>('upcoming');
  const [query, setQuery] = useState('');

  if (isPending) {
    return (
      <View testID="events-loading" style={styles.state}>
        <ActivityIndicator accessibilityLabel="Loading Events" />
      </View>
    );
  }
  if (isError) {
    return (
      <View testID="events-error" style={styles.state}>
        <Text>Could not load the Events.</Text>
        <Button testID="events-retry" title="Try again" onPress={() => refetch()} />
      </View>
    );
  }
  // The Summary follows the search, but not the selected Status.
  const found = search(data, query);
  const shown = withStatus(found, selected);
  return (
    <>
      <SearchField value={query} onChange={setQuery} />
      <StatusChips summary={summarise(found)} selected={selected} onSelect={setSelected} />
      {shown.length === 0 ? (
        <View testID="events-empty" style={styles.state}>
          <Text>No Events.</Text>
        </View>
      ) : (
        <FlashList
          // A new selection or search starts at the top. Without the key FlashList holds the visible card in place, so "All" opens in the middle of the list.
          key={`${selected} ${query}`}
          data={shown}
          // Android fades the scroll indicator after the first layout; an Argent idle wait reads the fade as a loading screen.
          persistentScrollbar
          // A drag hides the keyboard, so it does not cover the cards.
          keyboardDismissMode="on-drag"
          keyboardShouldPersistTaps="handled"
          keyExtractor={(event) => event.id}
          renderItem={({ item }) => <EventCard event={item} />}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  state: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});
