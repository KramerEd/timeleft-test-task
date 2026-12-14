import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Text } from '@/components/Text';
import { radius, space, type, useColors } from '@/constants/theme';

type Props = {
  value: string;
  onChange: (query: string) => void;
};

/** The search field of the Events screen, with a clear action while it holds text. */
export function SearchField({ value, onChange }: Props) {
  const colors = useColors();
  return (
    <View style={[styles.row, { backgroundColor: colors.field }]}>
      <TextInput
        testID="search-input"
        accessibilityLabel="Search Events"
        placeholder="Search by type, zone or city"
        placeholderTextColor={colors.secondary}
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
          hitSlop={8}
          onPress={() => onChange('')}
          style={styles.clear}>
          <Text tone="secondary">Clear</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: space.sm,
    marginTop: space.sm,
    borderRadius: radius.md,
  },
  input: { flex: 1, paddingHorizontal: space.md, paddingVertical: 10, fontSize: type.body.fontSize },
  clear: { paddingHorizontal: space.md, paddingVertical: 10 },
});
