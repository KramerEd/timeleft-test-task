import { StyleSheet } from 'react-native';

import { AvailabilityBar } from '@/components/AvailabilityBar';
import { ShareButton } from '@/components/ShareButton';
import { Text } from '@/components/Text';
import { figures } from '@/constants/theme';
import { availabilityLabel, bookedLabel, type Event } from '@/domain/events';
import { formatEventTime } from '@/domain/eventTime';
import { locationLabel } from '@/domain/location';

/** Everything the app knows about one Event. The placeholders are those of the Event card. */
export function EventDetails({ event }: { event: Event }) {
  // The Status has its own line here, so the seats line does not repeat "Past" or "Cancelled".
  const seats = event.status === 'past' || event.status === 'cancelled' ? null : availabilityLabel(event);
  const booked = bookedLabel(event);
  return (
    <>
      <Text testID="event-type" variant="largeTitle" style={styles.type}>
        {event.type}
      </Text>
      <Text testID="event-location">{locationLabel(event.zone, event.city, event.country)}</Text>
      <Text testID="event-date" style={figures}>{formatEventTime(event.time)}</Text>
      <Text testID="event-status" tone="secondary" style={styles.status}>
        {event.status}
      </Text>
      <AvailabilityBar event={event} testID="event-bar" />
      {booked && <Text testID="event-booked" style={figures}>{booked}</Text>}
      {seats && <Text testID="event-availability" style={figures}>{seats}</Text>}
      <ShareButton event={event} />
    </>
  );
}

const styles = StyleSheet.create({
  type: { textTransform: 'capitalize' },
  status: { textTransform: 'capitalize' },
});
