import { StyleSheet } from 'react-native';

import { AvailabilityBar } from '@/components/AvailabilityBar';
import { ShareButton } from '@/components/ShareButton';
import { Text } from '@/components/Themed';
import { availabilityLabel, bookedLabel, type Event } from '@/domain/events';
import { formatEventTime } from '@/domain/eventTime';

/** Everything the app knows about one Event. The placeholders are those of the Event card. */
export function EventDetails({ event }: { event: Event }) {
  // The Status has its own line here, so the seats line does not repeat "Past" or "Cancelled".
  const seats = event.status === 'past' || event.status === 'cancelled' ? null : availabilityLabel(event);
  const availability = [bookedLabel(event), seats].filter(Boolean).join(' · ');
  return (
    <>
      <Text testID="event-type" style={styles.type}>
        {event.type}
      </Text>
      <Text testID="event-location">
        {event.zone && event.city
          ? [event.zone, event.city, event.country].filter(Boolean).join(', ')
          : 'Location TBA'}
      </Text>
      <Text testID="event-date">{formatEventTime(event.time)}</Text>
      <Text testID="event-status" style={styles.status}>
        {event.status}
      </Text>
      <AvailabilityBar event={event} testID="event-bar" />
      {availability !== '' && <Text testID="event-availability">{availability}</Text>}
      <ShareButton event={event} />
    </>
  );
}

const styles = StyleSheet.create({
  type: { fontSize: 28, fontWeight: '700', textTransform: 'capitalize' },
  status: { textTransform: 'capitalize' },
});
