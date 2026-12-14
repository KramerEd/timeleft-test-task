import { Link, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Button, ScrollView } from 'react-native';

import { EventDetails } from '@/components/EventDetails';
import { Text } from '@/components/Themed';
import { useEvent } from '@/components/useEvents';

export default function EventScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: event, isPending, isError, refetch } = useEvent(id);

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
        <>
          <Text testID="event-error">Could not load the Event.</Text>
          {/* A shared link can open before any Feed has loaded, so this screen needs its own way out. */}
          <Button testID="event-retry" title="Try again" onPress={() => refetch()} />
        </>
      ) : (
        <>
          <Text testID="event-not-found">Event not found</Text>
          {/* dismissTo goes back to the Events screen when it is in the stack, and replaces this screen when it is not. */}
          <Link dismissTo href="/" testID="event-not-found-action" accessibilityRole="button" style={{ paddingVertical: 12 }}>
            <Text style={{ color: '#2e78b7' }}>Browse events</Text>
          </Link>
        </>
      )}
    </ScrollView>
  );
}
