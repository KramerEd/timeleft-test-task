import { Canvas, Circle } from '@shopify/react-native-skia';
import { usePathname } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useDerivedValue, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { useThemeColor } from './Themed';

const DURATION = 900;

/** A cover in the background colour, with a ringed hole that opens from the centre. It sits over the navigator and never takes a touch. */
export function Intro() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  // Only the first path counts: a cold start from a link does not begin at "/".
  const [done, setDone] = useState(pathname !== '/' || reduced);
  const { width, height } = useWindowDimensions();
  const cover = useThemeColor({}, 'background');
  const ring = useThemeColor({}, 'text');
  const far = Math.hypot(width, height) / 2;
  const hole = useSharedValue(0);
  // The cover is the stroke of one circle; the stroke is `2 * far` wide, so its inner edge is the hole.
  const r = useDerivedValue(() => hole.get() + far);

  // The canvas paints a frame late. Until the hole opens, the view itself is the cover.
  const solid = useAnimatedStyle(() => ({ backgroundColor: hole.get() < 1 ? cover : 'transparent' }));

  // Start on layout, not on mount: the clock must not run before the cover is on the screen.
  const play = () =>
    hole.set(
      withTiming(far, { duration: DURATION, easing: Easing.bezier(0.77, 0, 0.175, 1) }, () => {
        scheduleOnRN(setDone, true);
      })
    );

  if (done) return null;
  return (
    <Animated.View testID="intro" pointerEvents="none" style={[StyleSheet.absoluteFill, solid]} onLayout={play}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Circle cx={width / 2} cy={height / 2} r={r} color={cover} style="stroke" strokeWidth={2 * far} />
        <Circle cx={width / 2} cy={height / 2} r={hole} color={ring} style="stroke" strokeWidth={2} />
      </Canvas>
    </Animated.View>
  );
}
