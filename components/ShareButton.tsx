import { createURL } from 'expo-linking';
import { SymbolView } from 'expo-symbols';
import { Pressable, Share, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/Text';
import { pressed, radius, space, useColors } from '@/constants/theme';
import type { Event } from '@/domain/events';
import { shareMessage } from '@/domain/shareMessage';

/**
 * The one action of the Event screen, fixed above the bottom safe area. It opens the system share sheet
 * with a short message and the link `timeleft://event/<id>`.
 */
export function ShareButton({ event }: { event: Event }) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, space.lg), backgroundColor: colors.ground, borderTopColor: colors.hairline }]}>
      <Pressable
        testID="share-button"
        accessibilityRole="button"
        // A dismissed sheet resolves; the catch covers a platform that rejects, so no error shows.
        onPress={() => Share.share({ message: shareMessage(event, createURL(`event/${event.id}`)) }).catch(() => {})}
        style={(state) => [styles.button, { backgroundColor: colors.action }, state.pressed && pressed]}>
        <SymbolView name={{ ios: 'square.and.arrow.up', android: 'share', web: 'share' }} tintColor={colors.onAction} size={18} />
        <Text style={[styles.title, { color: colors.onAction }]}>Share</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { paddingHorizontal: space.lg, paddingTop: space.md, borderTopWidth: StyleSheet.hairlineWidth },
  button: { flexDirection: 'row', minHeight: 52, alignItems: 'center', justifyContent: 'center', gap: space.sm, borderRadius: radius.pill },
  title: { fontWeight: '600' },
});
