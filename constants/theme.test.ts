import { palette } from './theme';

// WCAG 2 contrast ratio of two #RRGGBB colours.
function contrast(a: string, b: string): number {
  const luminance = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe.each(['light', 'dark'] as const)('%s appearance', (appearance) => {
  const c = palette[appearance];

  test.each([
    ['ink', c.ink],
    ['secondary', c.secondary],
  ])('%s text reaches 4.5:1 on the ground and on a field', (_, text) => {
    expect(contrast(text, c.ground)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(text, c.field)).toBeGreaterThanOrEqual(4.5);
  });

  test('text on the action colour reaches 4.5:1', () => {
    expect(contrast(c.onAction, c.action)).toBeGreaterThanOrEqual(4.5);
  });

  test.each(Object.entries(c.types))('the %s mark reaches 3:1 on the ground', (_, hue) => {
    expect(contrast(hue, c.ground)).toBeGreaterThanOrEqual(3);
  });

  test('the ground is not pure black', () => {
    expect(c.ground).not.toBe('#000000');
  });
});
