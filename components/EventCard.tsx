import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { SeatMarks } from '@/components/SeatMarks';
import { Text } from '@/components/Text';
import { figures, pressed, radius, space, typeHue, useColors } from '@/constants/theme';
import { clock } from '@/domain/days';
import { availabilityLabel, type Event } from '@/domain/events';
import { formatEventTime } from '@/domain/eventTime';
import { invitation } from '@/domain/invitation';

type Props = {
  event: Event;
  /** The list has no day headers (sort order "Most seats left"), so the row carries its own date. */
  dated?: boolean;
};

/** One Event of the list, as an invitation: "Dinner in Chamberí, Madrid" with its time, then who it is for and the seats. */
export function EventCard({ event, dated = false }: Props) {
  const id = `event-card-${event.id}`;
  const label = availabilityLabel(event);
  const colors = useColors();
  const { what, where } = invitation(event);
  const over = event.status === 'past' || event.status === 'cancelled';
  return (
    <Link href={{ pathname: '/event/[id]', params: { id: event.id } }} asChild>
      {/* Link passes its own style to the Pressable, so the pressed state styles a View inside it. */}
      <Pressable testID={id}>
        {(state) => (
          <View style={[styles.card, { borderBottomColor: colors.hairline }, state.pressed && pressed]}>
            <View style={styles.line}>
              <Text
                testID={`${id}-location`}
                variant="title"
                tone={over ? 'secondary' : 'ink'}
                style={[styles.sentence, event.status === 'cancelled' && styles.struck]}>
                {what}
                {where ? <Text variant="title" tone="secondary">{' in '}</Text> : ' · '}
                {where ?? 'Location TBA'}
              </Text>
              {!dated && (
                <Text testID={`${id}-date`} tone={over ? 'secondary' : 'ink'} style={[figures, styles.time]}>
                  {clock(event.time)}
                </Text>
              )}
            </View>
            {dated && (
              <Text testID={`${id}-date`} variant="label" tone="secondary" style={figures}>
                {formatEventTime(event.time)}
              </Text>
            )}
            <View style={styles.facts}>
              <View style={[styles.mark, { backgroundColor: typeHue(colors, event.type) }]} />
              <Text testID={`${id}-type`} variant="label" tone="secondary" style={styles.type}>
                {event.type}
              </Text>
              {event.status === 'live' && (
                <View style={[styles.live, { backgroundColor: colors.action }]}>
                  <Text variant="label" style={{ color: colors.onAction }}>
                    Live
                  </Text>
                </View>
              )}
              <View style={styles.seats}>
                <SeatMarks event={event} testID={`${id}-bar`} />
                {label && (
                  <Text testID={`${id}-availability`} variant="label" tone="secondary" style={figures}>
                    {label}
                  </Text>
                )}
              </View>
            </View>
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
  line: { flexDirection: 'row', alignItems: 'baseline', gap: space.md },
  sentence: { flex: 1 },
  struck: { textDecorationLine: 'line-through' },
  // The time never wraps and never moves: every row has it at the same place.
  time: { fontWeight: '600' },
  // The facts wrap at a large text size, so nothing clips.
  facts: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: space.sm, rowGap: space.xs },
  mark: { width: 8, height: 8, borderRadius: 4 },
  type: { textTransform: 'capitalize' },
  live: { paddingHorizontal: space.sm, borderRadius: radius.pill },
  seats: { flexDirection: 'row', alignItems: 'center', gap: space.sm, marginLeft: 'auto' },
});
