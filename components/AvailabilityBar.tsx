import { StyleSheet, View } from 'react-native';

import { availabilityLabel, type Event } from '@/domain/events';

/** The fill bar of an Event: Booked of Capacity. Nothing when the Availability is unknown. */
export function AvailabilityBar({ event, testID }: { event: Event; testID: string }) {
  if (event.availability === null || event.booked === null || event.capacity === null) return null;
  return (
    <View
      testID={testID}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={availabilityLabel(event) ?? undefined}
      style={styles.bar}>
      {/* Booked can exceed Capacity (evt_87), so the fill stops at 100%. */}
      <View style={[styles.fill, { width: `${Math.min(100, (event.booked / event.capacity) * 100)}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { height: 6, borderRadius: 3, backgroundColor: '#ccc', overflow: 'hidden' },
  fill: { height: 6, backgroundColor: '#2f95dc' },
});
