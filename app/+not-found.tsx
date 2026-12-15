import { Link, Stack } from 'expo-router';
import { View } from 'react-native';

import { Text } from '@/components/Text';
import { space } from '@/constants/theme';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Not found' }} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: space.xl, gap: space.sm }}>
        <Text variant="title">This screen does not exist.</Text>
        <Link href="/" accessibilityRole="button" style={{ paddingVertical: space.md }}>
          <Text style={{ fontWeight: '600', textDecorationLine: 'underline' }}>Browse events</Text>
        </Link>
      </View>
    </>
  );
}
