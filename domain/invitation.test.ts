import { invitation, invitationSentence } from './invitation';

test('a complete Event reads "<Event type> in <Zone>, <City>"', () => {
  // evt_453
  expect(invitation({ type: 'dinner', zone: "Presqu'île", city: 'Lyon' })).toEqual({ what: 'Dinner', where: "Presqu'île, Lyon" });
});

test('a missing Zone or City leaves the part that exists', () => {
  expect(invitation({ type: 'run', zone: null, city: 'Paris' }).where).toBe('Paris');
  expect(invitation({ type: 'run', zone: 'Le Marais', city: null }).where).toBe('Le Marais');
});

test('no Zone and no City give no place', () => {
  expect(invitation({ type: 'drink', zone: null, city: null })).toEqual({ what: 'Drink', where: null });
});

test('the Event type "Other" reads "Event"', () => {
  expect(invitation({ type: 'Other', zone: 'Bastille', city: 'Paris' }).what).toBe('Event');
});

describe('invitationSentence', () => {
  test('joins the parts with "in"', () => {
    expect(invitationSentence({ type: 'dinner', zone: "Presqu'île", city: 'Lyon' })).toBe("Dinner in Presqu'île, Lyon");
  });

  test('adds the Country on the Event screen', () => {
    // evt_777
    expect(invitationSentence({ type: 'run', zone: 'Le Marais', city: 'Paris' }, 'France')).toBe('Run in Le Marais, Paris, France');
  });

  test('no Zone and no City read "Location TBA"', () => {
    expect(invitationSentence({ type: 'drink', zone: null, city: null })).toBe('Drink · Location TBA');
  });
});
