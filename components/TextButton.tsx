import { Pressable, StyleSheet } from 'react-native';

import { Text } from '@/components/Text';
import { pressed, space, target } from '@/constants/theme';

/** A quiet action: underlined ink text on a full-size target. */
export function TextButton({ testID, title, onPress }: { testID?: string; title: string; onPress: () => void }) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      onPress={onPress}
      style={(state) => [styles.button, state.pressed && pressed]}>
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: target, justifyContent: 'center', paddingHorizontal: space.md },
  title: { fontWeight: '600', textDecorationLine: 'underline' },
});
