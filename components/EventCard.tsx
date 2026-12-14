import { StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { availabilityLabel, type Event } from '@/domain/events';
import { formatEventTime } from '@/domain/eventTime';

export function EventCard({ event }: { event: Event }) {
  const id = `event-card-${event.id}`;
  const label = availabilityLabel(event);
  return (
    <View testID={id} style={styles.card}>
      <Text testID={`${id}-type`} style={styles.type}>
        {event.type}
      </Text>
      <Text testID={`${id}-location`}>
        {event.zone && event.city ? `${event.zone}, ${event.city}` : 'Location TBA'}
      </Text>
      <Text testID={`${id}-date`}>{formatEventTime(event.time)}</Text>
      {event.availability !== null && event.booked !== null && event.capacity !== null && (
        <View
          testID={`${id}-bar`}
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel={label ?? undefined}
          style={styles.bar}>
          {/* Booked can exceed Capacity (evt_87), so the fill stops at 100%. */}
          <View style={[styles.fill, { width: `${Math.min(100, (event.booked / event.capacity) * 100)}%` }]} />
        </View>
      )}
      {label && <Text testID={`${id}-availability`}>{label}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 4,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  bar: { height: 6, borderRadius: 3, backgroundColor: '#ccc', overflow: 'hidden' },
  fill: { height: 6, backgroundColor: '#2f95dc' },
  type: { fontSize: 17, fontWeight: '600', textTransform: 'capitalize' },
});
