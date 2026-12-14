import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/Text';
import { TextButton } from '@/components/TextButton';
import { useLoadedEvents } from '@/components/useEvents';
import { useFilters } from '@/components/useFilters';
import { pressed, radius, space, target, useColors } from '@/constants/theme';
import { cityOptions, NO_FILTERS, typeOptions, type SortOrder } from '@/domain/filters';

const SORTS: [SortOrder, string][] = [
  ['soonest', 'Soonest'],
  ['latest', 'Latest'],
  ['seats', 'Most seats left'],
];

/** The filter sheet: a form sheet of the platform. A tap on an option applies at once; a swipe down or Done closes it. */
export default function FiltersScreen() {
  // The whole Feed: the options do not shrink when a filter is on.
  const { data: events = [] } = useLoadedEvents();
  const [value, onChange] = useFilters();
  const colors = useColors();
  const insets = useSafeAreaInsets();

  return (
    // The scroll view is the root of the route: the iOS sheet follows the scroll of its first view. The header sticks in it.
    <ScrollView
      testID="filters-sheet"
      // On Android the sheet and its content share one drag.
      nestedScrollEnabled
      stickyHeaderIndices={[0]}
      contentContainerStyle={{ paddingBottom: insets.bottom + space.xl }}>
      {/* The sticky child gets a wrapper of the scroll view, so the row is one level down. */}
      <View style={{ backgroundColor: colors.ground }}>
        <View style={styles.header}>
          <TextButton testID="filters-clear" title="Clear" onPress={() => onChange(NO_FILTERS)} />
          <Text variant="heading" accessibilityRole="header">
            Filters
          </Text>
          <TextButton testID="filters-done" title="Done" onPress={() => router.back()} />
        </View>
      </View>
      <View style={styles.content}>
        {/* The sort order is first: the City list is long, and nothing below it shows without a scroll. */}
        <Title>Sort order</Title>
        <View style={[styles.segments, { borderColor: colors.hairline }]}>
          {SORTS.map(([sort, label]) => (
            <Chip
              key={sort}
              id={`sort-option-${sort}`}
              label={label}
              selected={value.sort === sort}
              onPress={() => onChange({ ...value, sort })}
              style={styles.segment}
            />
          ))}
        </View>

        <Title>Event type</Title>
        <View style={styles.chips}>
          <Chip id="type-option-all" label="All" selected={value.type === null} onPress={() => onChange({ ...value, type: null })} />
          {typeOptions(events).map((type) => (
            <Chip
              key={type}
              id={`type-option-${type.toLowerCase()}`}
              label={type[0].toUpperCase() + type.slice(1)}
              selected={value.type === type}
              onPress={() => onChange({ ...value, type })}
            />
          ))}
        </View>

        <Title>City</Title>
        <Row id="city-option-all" label="All cities" selected={value.city === null} onPress={() => onChange({ ...value, city: null })} />
        {cityOptions(events).map((city) => (
          <Row
            key={city.id}
            id={`city-option-${city.id}`}
            label={city.name}
            selected={value.city === city.id}
            onPress={() => onChange({ ...value, city: city.id })}
          />
        ))}
      </View>
    </ScrollView>
  );
}

function Title({ children }: { children: ReactNode }) {
  return (
    <Text variant="label" tone="secondary" accessibilityRole="header" style={styles.title}>
      {children}
    </Text>
  );
}

type Option = { id: string; label: string; selected: boolean; onPress: () => void };

/** A filled chip is the selected one; its text is also heavier, so the fill is not the only sign. */
function Chip({ id, label, selected, onPress, style }: Option & { style?: object }) {
  const colors = useColors();
  return (
    <Pressable
      testID={id}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={(state) => [
        styles.chip,
        { borderColor: selected ? colors.ink : colors.hairline },
        selected && { backgroundColor: colors.ink },
        style,
        state.pressed && pressed,
      ]}>
      <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8} style={selected && { color: colors.ground, fontWeight: '600' }}>
        {label}
      </Text>
    </Pressable>
  );
}

/** One City: a full-width row, with a check mark on the selected one. */
function Row({ id, label, selected, onPress }: Option) {
  const colors = useColors();
  return (
    <Pressable
      testID={id}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={(state) => [styles.row, { borderBottomColor: colors.hairline }, state.pressed && pressed]}>
      <Text style={[styles.city, selected && styles.on]}>{label}</Text>
      {selected && <SymbolView name={{ ios: 'checkmark', android: 'check', web: 'check' }} tintColor={colors.ink} size={18} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // The top padding leaves room for the grabber.
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: space.lg, paddingHorizontal: space.xs },
  content: { paddingHorizontal: space.lg },
  title: { fontWeight: '600', marginTop: space.lg, marginBottom: space.sm },
  segments: { flexDirection: 'row', gap: space.xs },
  segment: { flex: 1, paddingHorizontal: space.xs },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: {
    minHeight: target,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.lg,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: target, borderBottomWidth: StyleSheet.hairlineWidth },
  city: { flex: 1, paddingVertical: space.sm },
  on: { fontWeight: '600' },
});
