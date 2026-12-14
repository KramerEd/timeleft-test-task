import { Pressable, StyleSheet, TextInput } from 'react-native';

import { Text, View, useThemeColor } from '@/components/Themed';

type Props = {
  value: string;
  onChange: (query: string) => void;
};

/** The search field of the Events screen, with a clear action while it holds text. */
export function SearchField({ value, onChange }: Props) {
  const color = useThemeColor({}, 'text');
  return (
    <View style={styles.row}>
      <TextInput
        testID="search-input"
        accessibilityLabel="Search Events"
        placeholder="Search by type, zone or city"
        placeholderTextColor="#888"
        value={value}
        onChangeText={onChange}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        style={[styles.input, { color }]}
      />
      {value !== '' && (
        <Pressable
          testID="search-clear"
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          hitSlop={8}
          onPress={() => onChange('')}
          style={styles.clear}>
          <Text>Clear</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
  },
  input: { flex: 1, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16 },
  clear: { paddingHorizontal: 12, paddingVertical: 10 },
});
