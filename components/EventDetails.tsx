import { StyleSheet, View } from 'react-native';

import { SeatMarks } from '@/components/SeatMarks';
import { Text } from '@/components/Text';
import { figures, radius, space, typeHue, useColors } from '@/constants/theme';
import { fullEventTime } from '@/domain/days';
import { availabilityLabel, bookedLabel, type Event } from '@/domain/events';
import { invitation } from '@/domain/invitation';
import { locationLabel } from '@/domain/location';

/** One Event as an invitation: what, where, when and the seats. The placeholders are those of the Events list. */
export function EventDetails({ event }: { event: Event }) {
  const colors = useColors();
  const over = event.status === 'past' || event.status === 'cancelled';
  // The Status has its own tag here, so the seats line does not repeat "Past" or "Cancelled".
  const seats = over ? null : availabilityLabel(event);
  const booked = bookedLabel(event);
  const tone = over ? 'secondary' : 'ink';
  const struck = event.status === 'cancelled' && styles.struck;
  const live = event.status === 'live';
  return (
    <>
      {/* Two groups: the screen puts the first at the top and the second above the Share button. */}
      <View style={styles.group}>
      <View style={styles.kind}>
        <View style={[styles.mark, { backgroundColor: typeHue(colors, event.type) }]} />
        <Text testID="event-type" variant="label" tone="secondary" style={styles.type}>
          {event.type}
        </Text>
        {/* An upcoming Event is the normal case, so it has no tag. */}
        {event.status !== 'upcoming' && (
          <View style={[styles.tag, live ? { backgroundColor: colors.action, borderColor: colors.action } : { borderColor: colors.hairline }]}>
            <Text testID="event-status" variant="label" tone="secondary" style={[styles.status, live && { color: colors.onAction }]}>
              {event.status}
            </Text>
          </View>
        )}
      </View>

      {/* The sentence of the list, on two lines: "Dinner in" over the place. */}
      <View accessible accessibilityRole="header">
        <Text variant="largeTitle" tone={tone} style={struck}>
          {invitation(event).what}
          {(event.zone || event.city) && <Text variant="largeTitle" tone="secondary">{' in'}</Text>}
        </Text>
        <Text testID="event-location" variant="largeTitle" tone={tone} style={struck}>
          {locationLabel(event.zone, event.city, event.country)}
        </Text>
      </View>
      </View>

      <View style={styles.group}>
      <View style={[styles.fact, { borderTopColor: colors.hairline }]}>
        <Text variant="label" tone="secondary">
          When
        </Text>
        <Text testID="event-date" variant="title" tone={tone} style={figures}>
          {fullEventTime(event.time)}
        </Text>
      </View>

      {(booked || seats) && (
        <View style={[styles.fact, { borderTopColor: colors.hairline }]}>
          <Text variant="label" tone="secondary">
            Seats
          </Text>
          <SeatMarks event={event} testID="event-bar" size={12} />
          <View style={styles.seats}>
            {seats && (
              <Text testID="event-availability" style={[figures, styles.left]}>
                {seats}
              </Text>
            )}
            {booked && (
              <Text testID="event-booked" tone="secondary" style={figures}>
                {booked}
              </Text>
            )}
          </View>
        </View>
      )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  group: { gap: space.sm },
  kind: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  mark: { width: 10, height: 10, borderRadius: 5 },
  type: { textTransform: 'capitalize' },
  tag: { marginLeft: 'auto', paddingHorizontal: space.sm, paddingVertical: 2, borderRadius: radius.pill, borderWidth: 1 },
  status: { textTransform: 'capitalize' },
  struck: { textDecorationLine: 'line-through' },
  fact: { gap: space.sm, paddingTop: space.lg, marginTop: space.sm, borderTopWidth: StyleSheet.hairlineWidth },
  seats: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', columnGap: space.md },
  left: { fontWeight: '600' },
});
