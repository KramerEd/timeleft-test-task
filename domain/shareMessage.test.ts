import { shareMessage } from './shareMessage';

// evt_777, evt_530 and evt_280 have the values of the Feed (2026-12-14). The Incomplete Event is made up.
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
    expect(shareMessage(event, 'timeleft://event/evt_x_incomplete')).toBe(
      'Other · Location TBA · Date TBA\ntimeleft://event/evt_x_incomplete',
    );
  });

  test('a Zone with no City gives the Zone (evt_530)', () => {
    const event = { type: 'drink', zone: 'Malasaña', city: null, time: Date.parse('2027-04-13T16:30:00Z') };
    expect(shareMessage(event, 'timeleft://event/evt_530')).toBe('Drink · Malasaña · Tue 13 Apr 2027, 16:30\ntimeleft://event/evt_530');
  });

  test('a City with no Zone gives the City (evt_280)', () => {
    const event = { type: 'drink', zone: null, city: 'Paris', time: Date.parse('2027-06-20T21:00:00Z') };
    expect(shareMessage(event, 'timeleft://event/evt_280')).toBe('Drink · Paris · Sun 20 Jun 2027, 21:00\ntimeleft://event/evt_280');
  });
});
