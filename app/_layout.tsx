import { QueryClientProvider } from '@tanstack/react-query';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import 'react-native-reanimated';

import { Intro } from '@/components/Intro';
import { queryClient } from '@/components/useEvents';
import { FiltersProvider } from '@/components/useFilters';
import { radius, type, useColors } from '@/constants/theme';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

// A cold start from timeleft://event/<id> puts the Events screen under the Event screen, so Back stays in the app.
export const unstable_settings = { anchor: '(tabs)' };

export default function RootLayout() {
  const base = useColorScheme() === 'dark' ? DarkTheme : DefaultTheme;
  const colors = useColors();
  // The navigator paints the ground, so a screen needs no background of its own.
  const theme = {
    ...base,
    colors: { ...base.colors, background: colors.ground, card: colors.ground, text: colors.ink, border: colors.hairline, primary: colors.ink },
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={theme}>
        <FiltersProvider>
          <Stack screenOptions={{ headerTitleStyle: type.heading, headerTintColor: colors.ink, headerShadowVisible: false }}>
            {/* The title is what a screen reader says for the Back button of the Event screen. */}
            <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Events' }} />
            <Stack.Screen name="event/[id]" options={{ title: 'Event', headerBackButtonDisplayMode: 'minimal' }} />
            {/* The platform's sheet: a grabber, a swipe down and a tap outside close it. */}
            <Stack.Screen
              name="filters"
              options={{
                presentation: 'formSheet',
                headerShown: false,
                sheetGrabberVisible: true,
                sheetAllowedDetents: [0.7, 1],
                sheetCornerRadius: radius.md * 2,
                contentStyle: { backgroundColor: colors.ground },
              }}
            />
          </Stack>
          <Intro />
          <StatusBar style="auto" />
        </FiltersProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
