import { Link } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { AvailabilityBar } from '@/components/AvailabilityBar';
import { Text } from '@/components/Themed';
import { availabilityLabel, type Event } from '@/domain/events';
import { formatEventTime } from '@/domain/eventTime';

export function EventCard({ event }: { event: Event }) {
  const id = `event-card-${event.id}`;
  const label = availabilityLabel(event);
  return (
    <Link href={{ pathname: '/event/[id]', params: { id: event.id } }} asChild>
      <Pressable testID={id} style={styles.card}>
        <Text testID={`${id}-type`} style={styles.type}>
          {event.type}
        </Text>
        <Text testID={`${id}-location`}>
          {event.zone && event.city ? `${event.zone}, ${event.city}` : 'Location TBA'}
        </Text>
        <Text testID={`${id}-date`}>{formatEventTime(event.time)}</Text>
        <AvailabilityBar event={event} testID={`${id}-bar`} />
        {label && <Text testID={`${id}-availability`}>{label}</Text>}
      </Pressable>
    </Link>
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
