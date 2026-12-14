import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/Text';
import { figures, pressed, space, target, useColors } from '@/constants/theme';
import type { StatusFilter, Summary } from '@/domain/summary';

const CELLS: [StatusFilter, string][] = [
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

/** The Summary row: one cell per Status, plus "All". All five always show. An underline marks the selected one. */
export function StatusChips({ summary, selected, onSelect }: Props) {
  const colors = useColors();
  return (
    <View style={[styles.row, { borderBottomColor: colors.hairline }]}>
      {CELLS.map(([status, label]) => {
        const on = status === selected;
        const count = summary[status];
        // A Status with no Events is dimmer, and stays tappable: the empty state explains it.
        const tone = on || count > 0 ? 'ink' : 'secondary';
        return (
          <Pressable
            key={status}
            testID={`status-chip-${status}`}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            accessibilityLabel={`${label}, ${count} Events`}
            onPress={() => onSelect(status)}
            style={(state) => [styles.cell, state.pressed && pressed]}>
            {/* Five cells share the width, so a label shrinks before it clips, and grows less than body text. */}
            <Text
              variant="label"
              tone={on ? 'ink' : 'secondary'}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
              maxFontSizeMultiplier={1.6}
              style={on && styles.on}>
              {label}
            </Text>
            <Text tone={tone} maxFontSizeMultiplier={1.6} style={[figures, on && styles.on]}>
              {count}
            </Text>
            <View style={[styles.underline, on && { backgroundColor: colors.ink }]} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', paddingHorizontal: space.sm, marginTop: space.sm, borderBottomWidth: StyleSheet.hairlineWidth },
  // Equal widths keep all five cells on the screen, so a test can tap each one.
  cell: { flex: 1, minHeight: target, alignItems: 'center', justifyContent: 'flex-end', paddingHorizontal: 2 },
  on: { fontWeight: '600' },
  underline: { alignSelf: 'stretch', height: 2, marginTop: 6, marginHorizontal: space.xs },
});
