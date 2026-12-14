import { shareMessage } from './shareMessage';

describe('shareMessage: what the user sends to a friend', () => {
  test('a complete Event gives Event type, Zone, City and Event time, then the link', () => {
    // evt_777
    const event = { type: 'run', zone: 'Le Marais', city: 'Paris', time: Date.parse('2025-01-01T07:00:00Z') };
    expect(shareMessage(event, 'timeleft://event/evt_777')).toBe(
      'Run · Le Marais, Paris · Wed 1 Jan 2025, 07:00\ntimeleft://event/evt_777',
    );
  });

  test('an Incomplete Event gives the placeholders of the Event card and still has the link', () => {
    const event = { type: 'Other', zone: null, city: null, time: null };
    expect(shareMessage(event, 'timeleft://event/evt_1')).toBe(
      'Other · Location TBA · Date TBA\ntimeleft://event/evt_1',
    );
  });

  test('a Zone with no City gives "Location TBA", like the Event card', () => {
    const event = { type: 'drink', zone: 'Soho', city: null, time: null };
    expect(shareMessage(event, 'timeleft://event/evt_2')).toBe('Drink · Location TBA · Date TBA\ntimeleft://event/evt_2');
  });
});
