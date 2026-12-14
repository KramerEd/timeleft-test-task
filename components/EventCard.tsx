import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AvailabilityBar } from '@/components/AvailabilityBar';
import { Text } from '@/components/Text';
import { figures, pressed, space, useColors } from '@/constants/theme';
import { availabilityLabel, type Event } from '@/domain/events';
import { formatEventTime } from '@/domain/eventTime';
import { locationLabel } from '@/domain/location';

export function EventCard({ event }: { event: Event }) {
  const id = `event-card-${event.id}`;
  const label = availabilityLabel(event);
  const colors = useColors();
  return (
    <Link href={{ pathname: '/event/[id]', params: { id: event.id } }} asChild>
      {/* Link passes its own style to the Pressable, so the pressed state styles a View inside it. */}
      <Pressable testID={id}>
        {(state) => (
          <View style={[styles.card, { borderBottomColor: colors.hairline }, state.pressed && pressed]}>
            <Text testID={`${id}-type`} variant="title" style={styles.type}>
              {event.type}
            </Text>
            <Text testID={`${id}-location`}>{locationLabel(event.zone, event.city)}</Text>
            <Text testID={`${id}-date`} tone="secondary" style={figures}>
              {formatEventTime(event.time)}
            </Text>
            <AvailabilityBar event={event} testID={`${id}-bar`} />
            {label && (
              <Text testID={`${id}-availability`} variant="label" tone="secondary" style={figures}>
                {label}
              </Text>
            )}
          </View>
        )}
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: space.lg,
    paddingVertical: space.md,
    gap: space.xs,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  type: { textTransform: 'capitalize' },
});
