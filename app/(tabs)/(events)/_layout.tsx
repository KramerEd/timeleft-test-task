import { Stack } from 'expo-router';

import { type, useColors } from '@/constants/theme';

/**
 * Native tabs draw no header, so the Events screen sits in a stack of its own.
 * The title is small on purpose. A large title of iOS puts the list under the header, and FlashList scrolls to 0 as "the top".
 */
export default function EventsLayout() {
  const colors = useColors();
  return (
    <Stack
      screenOptions={{
        title: 'Events',
        headerTitleStyle: type.heading,
        headerTintColor: colors.ink,
        headerShadowVisible: false,
      }}
    />
  );
}
