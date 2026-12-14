import { EventList } from '@/components/EventList';
import { View } from 'react-native';

export default function EventsScreen() {
  return (
    // Not collapsable: iOS looks for the list through this view, to scroll it up on a tab tap.
    <View testID="events-screen" collapsable={false} style={{ flex: 1 }}>
      <EventList />
    </View>
  );
}
