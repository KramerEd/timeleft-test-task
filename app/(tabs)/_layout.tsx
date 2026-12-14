import { NativeTabs } from 'expo-router/native-tabs';

import { useColors } from '@/constants/theme';

/** The platform's own tab bar, with one tab: Liquid Glass on iOS 26, a Material navigation bar on Android. */
export default function TabLayout() {
  const colors = useColors();
  return (
    <NativeTabs tintColor={colors.ink} backgroundColor={colors.ground} indicatorColor={colors.hairline} rippleColor={colors.hairline}>
      <NativeTabs.Trigger name="(events)">
        <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} md="home" />
        <NativeTabs.Trigger.Label>Events</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
