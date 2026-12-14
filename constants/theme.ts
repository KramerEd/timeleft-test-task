import { Platform, useColorScheme, type TextStyle } from 'react-native';

/** Every colour of the app, per appearance. The light values were measured on timeleft.com (see the spec). */
export const palette = {
  light: {
    ground: '#F7F3ED',
    field: '#F2EFE9',
    ink: '#111111',
    secondary: '#666362',
    hairline: '#DED7CA',
    /** Only for the Share button and the Live tag. Selection uses ink. */
    action: '#FEBFDF',
    onAction: '#111111',
    /** The dim layer behind a sheet. */
    scrim: 'rgba(0,0,0,0.4)',
    /** One hue per Event type, only for the Event type mark. Other uses `secondary`. */
    // The spec gives drink as #D9822B; that reaches only 2.6:1 on the ground, so it is darker here.
    types: { dinner: '#7A1F3D', drink: '#BD6A14', run: '#1F6B4A', brunch: '#3B5BA9' },
  },
  dark: {
    // Warm and never pure black.
    ground: '#151311',
    field: '#211E1B',
    ink: '#F7F3ED',
    secondary: '#A8A29A',
    hairline: '#2E2A26',
    action: '#FEBFDF',
    onAction: '#111111',
    /** The dim layer behind a sheet. */
    scrim: 'rgba(0,0,0,0.4)',
    types: { dinner: '#E0708F', drink: '#E59A4A', run: '#4FB487', brunch: '#7F9BE6' },
  },
};

export type Colors = (typeof palette)['light'];

// A serif of the platform: Georgia on iOS, Noto Serif on Android. No font file ships with the app.
// Not `ui-serif`: the native header of iOS takes a font by name only, and the title must match the rows.
const serif = Platform.select({ ios: 'Georgia', default: 'serif' });

/** Type styles. Sizes are at the default text size; every Text follows the system setting. */
export const type = {
  largeTitle: { fontFamily: serif, fontSize: 32, lineHeight: 38 },
  title: { fontFamily: serif, fontSize: 20, lineHeight: 26 },
  heading: { fontFamily: serif, fontSize: 17, lineHeight: 22 },
  body: { fontSize: 16, lineHeight: 22 },
  label: { fontSize: 13, lineHeight: 18 },
} satisfies Record<string, TextStyle>;

/** For times and counts, so digits keep one width down a column. */
export const figures: TextStyle = { fontVariant: ['tabular-nums'] };

/** The 4-point spacing scale. */
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export const radius = { sm: 8, md: 12, pill: 999 };

/** The smallest touch target: 44 points on iOS, 48 dp on Android. */
export const target = Platform.select({ android: 48, default: 44 });

/** A pressed row or button dims. */
export const pressed = { opacity: 0.55 };

/** The hue of an Event type mark. */
export function typeHue(colors: Colors, eventType: string): string {
  return (colors.types as Record<string, string>)[eventType] ?? colors.secondary;
}

/** The colours of the current appearance. The one hook every component reads. */
export function useColors(): Colors {
  return palette[useColorScheme() === 'dark' ? 'dark' : 'light'];
}
