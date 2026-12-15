import { router } from 'expo-router';

/**
 * A link that arrives while the app runs first closes what is open above the Events screen.
 * Without this, a link that arrives while the filter sheet is open shows the Event screen as a card over the sheet, with no Back button.
 */
export function redirectSystemPath({ path, initial }: { path: string; initial: boolean }) {
  if (!initial && router.canDismiss()) router.dismissAll();
  return path;
}
