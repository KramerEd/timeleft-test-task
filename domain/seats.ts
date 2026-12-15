import { showsFillBar, type Event } from './events';

const MOST = 10;

/**
 * The seat marks of an Event: `filled` marks are Booked, the other marks are free. `null` where the fill bar showed nothing.
 * Up to 10 seats there is one mark per seat. Above that, 10 marks show the share that is Booked.
 */
export function seatMarks(event: Pick<Event, 'status' | 'availability' | 'booked' | 'capacity'>): { filled: number; total: number } | null {
  const { booked, capacity, availability } = event;
  if (!showsFillBar(event) || booked === null || capacity === null) return null;
  const total = Math.min(capacity, MOST);
  // Booked can exceed Capacity (evt_87).
  if (availability === 0) return { filled: total, total };
  const share = Math.round((booked / capacity) * total);
  // Rounding must not hide the last free seat, nor the first Booked one.
  return { filled: Math.min(total - 1, Math.max(booked > 0 ? 1 : 0, share)), total };
}
