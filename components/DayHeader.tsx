import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/Text';
import { space, useColors } from '@/constants/theme';
import type { DayHeader as Day } from '@/domain/days';

/** The header of one day of the Events list. It sticks while its day scrolls, so it paints the ground. */
export function DayHeader({ day }: { day: Day }) {
  const colors = useColors();
  return (
    <View style={[styles.header, { backgroundColor: colors.ground }]}>
      <Text variant="heading" accessibilityRole="header">
        {day.label}
      </Text>
      {day.today && (
        <Text variant="label" tone="secondary">
          Today
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    columnGap: space.sm,
    paddingHorizontal: space.lg,
    paddingTop: space.lg,
    paddingBottom: space.xs,
  },
});
