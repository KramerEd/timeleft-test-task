import { StyleSheet, View } from 'react-native';

import { useColors } from '@/constants/theme';
import { availabilityLabel, showsFillBar, type Event } from '@/domain/events';

/** The fill bar of an Event: Booked of Capacity. Nothing for an Event that `showsFillBar` rejects. */
export function AvailabilityBar({ event, testID }: { event: Event; testID: string }) {
  const colors = useColors();
  // A known Availability means Booked and Capacity are numbers; the two checks only tell the compiler.
  if (!showsFillBar(event) || event.booked === null || event.capacity === null) return null;
  return (
    <View
      testID={testID}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={availabilityLabel(event) ?? undefined}
      style={[styles.bar, { backgroundColor: colors.hairline }]}>
      {/* Booked can exceed Capacity (evt_87), so the fill stops at 100%. */}
      <View style={[styles.fill, { backgroundColor: colors.ink, width: `${Math.min(100, (event.booked / event.capacity) * 100)}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { height: 6, borderRadius: 3, overflow: 'hidden' },
  fill: { height: 6 },
});
