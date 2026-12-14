import { expo } from './app.json';

// Argent tests launch one id on both platforms, and shared links use the scheme.
test('app config has the timeleft scheme and one id for both platforms', () => {
  expect(expo.scheme).toBe('timeleft');
  expect(expo.ios.bundleIdentifier).toBe(expo.android.package);
});
