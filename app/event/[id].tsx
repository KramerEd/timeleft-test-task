import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, ScrollView } from 'react-native';

import { EventDetails } from '@/components/EventDetails';
import { Text } from '@/components/Themed';
import { useEvent } from '@/components/useEvents';

export default function EventScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: event, isPending, isError } = useEvent(id);

  return (
    // The inset keeps the content below the native header on iOS.
    <ScrollView
      testID="event-screen"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 16, gap: 8 }}>
      {event ? (
        <EventDetails event={event} />
      ) : isPending ? (
        <ActivityIndicator testID="event-loading" accessibilityLabel="Loading the Event" />
      ) : isError ? (
        <Text testID="event-error">Could not load the Event.</Text>
      ) : (
        <Text testID="event-not-found">Event not found</Text>
      )}
    </ScrollView>
  );
}
