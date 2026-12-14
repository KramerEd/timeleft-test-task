import { FlashList } from '@shopify/flash-list';
import { ActivityIndicator, Button, StyleSheet } from 'react-native';

import { EventCard } from '@/components/EventCard';
import { Text, View } from '@/components/Themed';
import { useEvents } from '@/components/useEvents';

export function EventList() {
  const { data, isPending, isLoadingError, isRefetchError, isRefetching, refetch } = useEvents();

  if (isPending) {
    return (
      <View testID="events-loading" style={styles.state}>
        <ActivityIndicator accessibilityLabel="Loading Events" />
      </View>
    );
  }
  // A failed refresh keeps the old list, so only a failed first load takes the screen.
  if (isLoadingError) {
    return (
      <View testID="events-error" style={styles.state}>
        <Text>Could not load the Events.</Text>
        <Button testID="events-retry" title="Try again" onPress={() => refetch()} />
      </View>
    );
  }
  if (data.length === 0) {
    return (
      <View testID="events-empty" style={styles.state}>
        <Text>No Events.</Text>
      </View>
    );
  }
  return (
    <FlashList
      data={data}
      refreshing={isRefetching}
      onRefresh={() => refetch()}
      ListHeaderComponent={isRefetchError ? <RefreshError /> : null}
      // Android fades the scroll indicator after the first layout; an Argent idle wait reads the fade as a loading screen.
      persistentScrollbar
      keyExtractor={(event) => event.id}
      renderItem={({ item }) => <EventCard event={item} />}
    />
  );
}

function RefreshError() {
  return (
    <Text testID="events-refresh-error" accessibilityRole="alert" style={styles.refreshError}>
      Could not refresh. This list may be out of date.
    </Text>
  );
}

const styles = StyleSheet.create({
  state: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  refreshError: { padding: 12, textAlign: 'center' },
});
