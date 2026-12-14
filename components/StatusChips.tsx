import { Pressable, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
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
          style={[styles.chip, status === selected && styles.selected]}>
          <Text style={styles.label} numberOfLines={1}>
            {label}
          </Text>
          <Text style={styles.count}>{summary[status]}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 6, paddingHorizontal: 8, paddingVertical: 8 },
  // Equal widths keep all five chips on the screen, so a test can tap each one.
  chip: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  selected: { borderColor: '#2f95dc', backgroundColor: '#2f95dc33' },
  label: { fontSize: 12 },
  count: { fontSize: 15, fontWeight: '600' },
});
