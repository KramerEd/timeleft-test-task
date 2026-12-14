import { QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import 'react-native-reanimated';

import { Intro } from '@/components/Intro';
import { useColorScheme } from '@/components/useColorScheme';
import { queryClient } from '@/components/useEvents';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

// A cold start from timeleft://event/<id> puts the Events screen under the Event screen, so Back stays in the app.
export const unstable_settings = { anchor: '(tabs)' };

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          {/* The title is what a screen reader says for the Back button of the Event screen. */}
          <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Events' }} />
          <Stack.Screen name="event/[id]" options={{ title: 'Event', headerBackButtonDisplayMode: 'minimal' }} />
        </Stack>
        <Intro />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
