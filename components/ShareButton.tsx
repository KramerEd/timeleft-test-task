import { createURL } from 'expo-linking';
import { Button, Share } from 'react-native';

import type { Event } from '@/domain/events';
import { shareMessage } from '@/domain/shareMessage';

/** Opens the system share sheet with a short message and the link `timeleft://event/<id>`. */
export function ShareButton({ event }: { event: Event }) {
  return (
    <Button
      testID="share-button"
      title="Share"
      // A dismissed sheet resolves; the catch covers a platform that rejects, so no error shows.
      onPress={() => Share.share({ message: shareMessage(event, createURL(`event/${event.id}`)) }).catch(() => {})}
    />
  );
}
