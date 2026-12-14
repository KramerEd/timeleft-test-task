import { EventList } from '@/components/EventList';
import { View } from 'react-native';

export default function EventsScreen() {
  return (
    <View testID="events-screen" style={{ flex: 1 }}>
      <EventList />
    </View>
  );
}
