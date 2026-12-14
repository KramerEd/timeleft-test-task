import { StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import type { Event } from '@/domain/events';
import { formatEventTime } from '@/domain/eventTime';

export function EventCard({ event }: { event: Event }) {
  const id = `event-card-${event.id}`;
  return (
    <View testID={id} style={styles.card}>
      <Text testID={`${id}-type`} style={styles.type}>
        {event.type}
      </Text>
      <Text testID={`${id}-location`}>
        {event.zone && event.city ? `${event.zone}, ${event.city}` : 'Location TBA'}
      </Text>
      <Text testID={`${id}-date`}>{formatEventTime(event.time)}</Text>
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
  type: { fontSize: 17, fontWeight: '600', textTransform: 'capitalize' },
});
