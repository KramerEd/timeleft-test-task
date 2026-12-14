import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/Text';
import { figures, pressed, radius, space, useColors } from '@/constants/theme';
import type { StatusFilter, Summary } from '@/domain/summary';

const CHIPS: [StatusFilter, string][] = [
  ['all', 'All'],
  ['upcoming', 'Upcoming'],
  ['live', 'Live'],
  ['past', 'Past'],
  ['cancelled', 'Cancelled'],
];

type Props = {
  summary: Summary;
  selected: StatusFilter;
  onSelect: (status: StatusFilter) => void;
};

/** The Summary row: one chip per Status, plus "All". All five always show. */
export function StatusChips({ summary, selected, onSelect }: Props) {
  const colors = useColors();
  return (
    <View style={styles.row}>
      {CHIPS.map(([status, label]) => (
        <Pressable
          key={status}
          testID={`status-chip-${status}`}
          accessibilityRole="button"
          accessibilityState={{ selected: status === selected }}
          accessibilityLabel={`${label}, ${summary[status]} Events`}
          onPress={() => onSelect(status)}
          style={(state) => [styles.chip, { borderColor: status === selected ? colors.ink : colors.hairline }, state.pressed && pressed]}>
          <Text variant="label" style={styles.label} numberOfLines={1}>
            {label}
          </Text>
          <Text style={[styles.count, figures]}>{summary[status]}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 6, paddingHorizontal: space.sm, paddingVertical: space.sm },
  // Equal widths keep all five chips on the screen, so a test can tap each one.
  chip: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
    borderRadius: radius.sm,
    borderWidth: 1,
  },
  label: { fontSize: 12 },
  count: { fontWeight: '600' },
});
