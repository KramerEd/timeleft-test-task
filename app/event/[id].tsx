import { Link, useLocalSearchParams } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { ActivityIndicator, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { EventDetails } from '@/components/EventDetails';
import { ShareButton } from '@/components/ShareButton';
import { Text } from '@/components/Text';
import { TextButton } from '@/components/TextButton';
import { space, target, useColors } from '@/constants/theme';
import { useEvent } from '@/components/useEvents';

export default function EventScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: event, isPending, isError, refetch } = useEvent(id);
  const colors = useColors();
  // On iOS the screen lies under the native header. The room for it is padding, not an inset,
  // so the content can fill exactly one screen: an inset would add the header height to it.
  const header = useHeaderHeight();
  const under = Platform.OS === 'ios' ? header : 0;

  return (
    <View style={styles.screen}>
      <ScrollView
        testID="event-screen"
        contentInsetAdjustmentBehavior="never"
        scrollIndicatorInsets={{ top: under }}
        contentContainerStyle={[event ? styles.invitation : styles.state, { paddingTop: under + space.xl }]}>
        {event ? (
          <EventDetails event={event} />
        ) : isPending ? (
          <ActivityIndicator testID="event-loading" color={colors.secondary} accessibilityLabel="Loading the event" />
        ) : isError ? (
          <>
            <Text testID="event-error">Could not load the event.</Text>
            {/* A shared link can open before any Feed has loaded, so this screen needs its own way out. */}
            <TextButton testID="event-retry" title="Try again" onPress={() => refetch()} />
          </>
        ) : (
          <>
            <Text testID="event-not-found" variant="title">
              Event not found
            </Text>
            <Text tone="secondary" style={styles.cause}>
              The link is old, or the event was removed.
            </Text>
            {/* dismissTo goes back to the Events screen when it is in the stack, and replaces this screen when it is not. */}
            <Link dismissTo href="/" testID="event-not-found-action" accessibilityRole="button" style={styles.action}>
              <Text style={styles.browse}>Browse events</Text>
            </Link>
          </>
        )}
      </ScrollView>
      {/* Outside the scroll view: the action stays in reach, and never covers the invitation. */}
      {event && <ShareButton event={event} />}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  // The invitation fills the screen: what and where at the top, when and the seats above the action.
  invitation: { flexGrow: 1, justifyContent: 'space-between', padding: space.lg, gap: space.xl },
  state: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: space.xl, gap: space.sm },
  cause: { textAlign: 'center' },
  action: { minHeight: target, paddingVertical: space.md },
  browse: { fontWeight: '600', textDecorationLine: 'underline' },
});
