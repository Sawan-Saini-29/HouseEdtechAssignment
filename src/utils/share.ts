import { Share, Platform } from 'react-native';
import type { ContentItem } from '@/types';
import { STRINGS } from '@/constants';

export const shareContent = async (
  content: Pick<ContentItem, 'title' | 'description'>
): Promise<void> => {
  const message = Platform.select({
    ios: `Check out "${content.title}" on ${STRINGS.app.name}!`,
    default: `Check out "${content.title}" on ${STRINGS.app.name}!\n\n${content.description}`,
  });

  await Share.share({
    title: content.title,
    message: message ?? `Check out "${content.title}" on ${STRINGS.app.name}!`,
  });
};
