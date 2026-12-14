import { usePathname } from 'expo-router';
import { useState } from 'react';
import { Image, StyleSheet, useColorScheme } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { useColors } from '@/constants/theme';

const FADE = 300;
// On iOS the native header and the tab bar report their sizes a moment after the first frame, and the list settles
// by a few points. The cover stays for that moment, so the user never sees the settle.
const HOLD = 250;
// The width of the mark on the native splash (`imageWidth` in app.json), so the hand-off shows no jump.
const MARK = 120;

/**
 * The launch: a cover that looks like the native splash and fades out over the Events screen.
 * It never takes a touch and hides nothing from a screen reader, so the app is usable from the first frame.
 */
export function Intro() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  // Only the first path counts: a cold start from a link does not begin at "/". Reduced motion gets no cover.
  const [done, setDone] = useState(pathname !== '/' || reduced);
  const dark = useColorScheme() === 'dark';
  const { ground } = useColors();
  const opacity = useSharedValue(1);
  const fade = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  // Start on layout, not on mount: the clock must not run before the cover is on the screen.
  const play = () =>
    opacity.set(
      withDelay(
        HOLD,
        withTiming(0, { duration: FADE }, () => {
          scheduleOnRN(setDone, true);
        })
      )
    );

  if (done) return null;
  return (
    <Animated.View
      testID="intro"
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[StyleSheet.absoluteFill, styles.cover, { backgroundColor: ground }, fade]}
      onLayout={play}>
      <Image
        source={dark ? require('@/assets/images/splash-icon-dark.png') : require('@/assets/images/splash-icon.png')}
        style={styles.mark}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cover: { alignItems: 'center', justifyContent: 'center' },
  mark: { width: MARK, height: MARK },
});
