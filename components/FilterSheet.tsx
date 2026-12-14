import { useState, type ReactNode } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Text } from '@/components/Text';
import { TextButton } from '@/components/TextButton';
import { pressed, radius, space, useColors } from '@/constants/theme';
import type { Event } from '@/domain/events';
import { activeCount, cityOptions, NO_FILTERS, typeOptions, type Filters, type SortOrder } from '@/domain/filters';

const SORTS: [SortOrder, string][] = [
  ['soonest', 'Soonest'],
  ['latest', 'Latest'],
  ['seats', 'Most seats left'],
];

type Props = {
  /** The whole Feed: the options do not shrink when a filter is on. */
  events: Event[];
  value: Filters;
  onChange: (filters: Filters) => void;
};

/** The Filters button and the sheet it opens. A tap on an option applies at once. */
export function FilterSheet({ events, value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const count = activeCount(value);
  const close = () => setOpen(false);
  const colors = useColors();

  return (
    <>
      <Pressable
        testID="filters-button"
        accessibilityRole="button"
        accessibilityLabel={`Filters, ${count} active`}
        onPress={() => setOpen(true)}
        style={(state) => [styles.button, { borderColor: colors.hairline }, state.pressed && pressed]}>
        <Text>{count ? `Filters (${count})` : 'Filters'}</Text>
      </Pressable>
      <Modal visible={open} transparent animationType="slide" onRequestClose={close}>
        <View style={[styles.backdrop, { backgroundColor: colors.scrim }]}>
          <View testID="filters-sheet" style={[styles.sheet, { backgroundColor: colors.ground }]}>
            <View style={styles.header}>
              <TextButton testID="filters-clear" title="Clear" onPress={() => onChange(NO_FILTERS)} />
              <TextButton testID="filters-done" title="Done" onPress={close} />
            </View>
            <ScrollView>
              <Group title="Event type">
                <Option id="type-option-all" label="All" selected={value.type === null} onPress={() => onChange({ ...value, type: null })} />
                {typeOptions(events).map((type) => (
                  <Option
                    key={type}
                    id={`type-option-${type.toLowerCase()}`}
                    label={type[0].toUpperCase() + type.slice(1)}
                    selected={value.type === type}
                    onPress={() => onChange({ ...value, type })}
                  />
                ))}
              </Group>
              <Group title="City">
                <Option id="city-option-all" label="All" selected={value.city === null} onPress={() => onChange({ ...value, city: null })} />
                {cityOptions(events).map((city) => (
                  <Option
                    key={city.id}
                    id={`city-option-${city.id}`}
                    label={city.name}
                    selected={value.city === city.id}
                    onPress={() => onChange({ ...value, city: city.id })}
                  />
                ))}
              </Group>
              <Group title="Sort order">
                {SORTS.map(([sort, label]) => (
                  <Option
                    key={sort}
                    id={`sort-option-${sort}`}
                    label={label}
                    selected={value.sort === sort}
                    onPress={() => onChange({ ...value, sort })}
                  />
                ))}
              </Group>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Text variant="label" tone="secondary" style={styles.title}>
        {title}
      </Text>
      <View style={styles.options}>{children}</View>
    </>
  );
}

function Option(props: { id: string; label: string; selected: boolean; onPress: () => void }) {
  const colors = useColors();
  return (
    <Pressable
      testID={props.id}
      accessibilityRole="button"
      accessibilityState={{ selected: props.selected }}
      onPress={props.onPress}
      style={(state) => [
        styles.option,
        { borderColor: props.selected ? colors.ink : colors.hairline },
        props.selected && { backgroundColor: colors.ink },
        state.pressed && pressed,
      ]}>
      <Text style={props.selected && { color: colors.ground }}>{props.label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
    marginHorizontal: space.sm,
    marginBottom: space.sm,
    paddingHorizontal: space.md,
    paddingVertical: 6,
    borderRadius: radius.sm,
    borderWidth: 1,
  },
  backdrop: { flex: 1, justifyContent: 'flex-end' },
  sheet: { maxHeight: '80%', padding: space.lg, paddingBottom: space.xxl, borderTopLeftRadius: radius.md, borderTopRightRadius: radius.md },
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { fontWeight: '600', marginTop: space.md, marginBottom: 6 },
  // The options wrap, so all Cities fit on the sheet and a test can tap each one without a scroll.
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  option: { paddingHorizontal: space.md, paddingVertical: 6, borderRadius: radius.sm, borderWidth: 1 },
});
