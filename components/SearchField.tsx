import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { pressed, radius, space, target, type, useColors } from '@/constants/theme';

type Props = {
  value: string;
  onChange: (query: string) => void;
};

/** The search field of the Events screen, with a clear action while it holds text. */
export function SearchField({ value, onChange }: Props) {
  const colors = useColors();
  return (
    <View style={[styles.field, { backgroundColor: colors.field }]}>
      <SymbolView name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} tintColor={colors.secondary} size={18} />
      <TextInput
        testID="search-input"
        accessibilityLabel="Search events"
        placeholder="Search by type, zone or city"
        placeholderTextColor={colors.secondary}
        selectionColor={colors.ink}
        value={value}
        onChangeText={onChange}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        style={[styles.input, { color: colors.ink }]}
      />
      {value !== '' && (
        <Pressable
          testID="search-clear"
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          onPress={() => onChange('')}
          style={(state) => [styles.clear, state.pressed && pressed]}>
          <SymbolView name={{ ios: 'xmark.circle.fill', android: 'cancel', web: 'cancel' }} tintColor={colors.secondary} size={18} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: target,
    marginHorizontal: space.lg,
    marginTop: space.sm,
    paddingLeft: space.md,
    borderRadius: radius.md,
  },
  input: { flex: 1, alignSelf: 'stretch', paddingHorizontal: space.sm, paddingVertical: space.sm, fontSize: type.body.fontSize },
  // The whole right end of the field is the target.
  clear: { width: target, alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' },
});
