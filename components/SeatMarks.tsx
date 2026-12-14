import { View } from 'react-native';

import { useColors } from '@/constants/theme';
import { availabilityLabel, type Event } from '@/domain/events';
import { seatMarks } from '@/domain/seats';

/** The seats of an Event as marks: a filled mark is Booked, a hollow mark is free. Nothing for an Event that `seatMarks` rejects. */
export function SeatMarks({ event, testID, size = 8 }: { event: Event; testID: string; size?: number }) {
  const colors = useColors();
  const marks = seatMarks(event);
  if (!marks) return null;
  return (
    <View
      testID={testID}
      accessible
      accessibilityRole="progressbar"
      // The marks never stand alone: a screen reader gets the same words as the label beside them.
      accessibilityLabel={availabilityLabel(event) ?? undefined}
      style={{ flexDirection: 'row', gap: size * 0.375 }}>
      {Array.from({ length: marks.total }, (_, seat) => (
        <View
          key={seat}
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: 1.5,
            borderColor: colors.ink,
            backgroundColor: seat < marks.filled ? colors.ink : undefined,
          }}
        />
      ))}
    </View>
  );
}
