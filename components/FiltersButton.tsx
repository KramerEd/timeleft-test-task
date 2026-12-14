import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/Text';
import { figures, pressed, space, useColors } from '@/constants/theme';

const SIZE = 56;

/** The height the button takes above its `bottom`: the list keeps this much free at its end, so the button never covers the last Event. */
export const FILTERS_BUTTON_ROOM = SIZE + space.lg;

/** The Filters button: one round button at the bottom right, above the tab bar, with the number of active filters. */
export function FiltersButton({ count, bottom, onPress }: { count: number; bottom: number; onPress: () => void }) {
  const colors = useColors();
  return (
    <Pressable
      testID="filters-button"
      accessibilityRole="button"
      accessibilityLabel={`Filters, ${count} active`}
      onPress={onPress}
      style={(state) => [
        styles.button,
        { backgroundColor: colors.ink, bottom },
        state.pressed && pressed,
      ]}>
      <SymbolView
        name={{ ios: 'line.3.horizontal.decrease', android: 'filter_list', web: 'filter_list' }}
        tintColor={colors.ground}
        size={24}
      />
      {count > 0 && (
        <View style={[styles.badge, { backgroundColor: colors.ground, borderColor: colors.ink }]}>
          <Text variant="label" maxFontSizeMultiplier={1.3} style={[figures, styles.count]}>
            {count}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    right: space.lg,
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.xs,
  },
  count: { fontWeight: '600', lineHeight: 16 },
});
