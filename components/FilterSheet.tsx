import { useState, type ReactNode } from 'react';
import { Button, Modal, Pressable, View as Backdrop, ScrollView, StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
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

  return (
    <>
      <Pressable
        testID="filters-button"
        accessibilityRole="button"
        accessibilityLabel={`Filters, ${count} active`}
        onPress={() => setOpen(true)}
        style={styles.button}>
        <Text>{count ? `Filters (${count})` : 'Filters'}</Text>
      </Pressable>
      <Modal visible={open} transparent animationType="slide" onRequestClose={close}>
        <Backdrop style={styles.backdrop}>
          <View testID="filters-sheet" style={styles.sheet}>
            <View style={styles.header}>
              <Button testID="filters-clear" title="Clear" onPress={() => onChange(NO_FILTERS)} />
              <Button testID="filters-done" title="Done" onPress={close} />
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
        </Backdrop>
      </Modal>
    </>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.options}>{children}</View>
    </>
  );
}

function Option(props: { id: string; label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable
      testID={props.id}
      accessibilityRole="button"
      accessibilityState={{ selected: props.selected }}
      onPress={props.onPress}
      style={[styles.option, props.selected && styles.selected]}>
      <Text>{props.label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
    marginHorizontal: 8,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: '#0006' },
  sheet: { maxHeight: '80%', padding: 16, paddingBottom: 32, borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { fontSize: 13, fontWeight: '600', marginTop: 12, marginBottom: 6 },
  // The options wrap, so all Cities fit on the sheet and a test can tap each one without a scroll.
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  option: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: '#ccc' },
  selected: { borderColor: '#2f95dc', backgroundColor: '#2f95dc33' },
});
