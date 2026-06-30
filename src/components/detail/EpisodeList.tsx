import React, { useCallback } from 'react';
import { View, Text, FlatList, type ListRenderItem } from 'react-native';
import { AppImage } from '@/components/common';
import { SectionHeader } from '@/components/common';
import { useAppTheme } from '@/theme';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import type { Episode } from '@/types';

interface EpisodeListProps {
  episodes: Episode[];
}

const EpisodeCard: React.FC<{ episode: Episode }> = React.memo(({ episode }) => {
  const { theme } = useAppTheme();
  const layout = useResponsiveLayout();
  const thumbWidth = layout.wp(32);

  return (
    <View
      style={{
        flexDirection: 'row',
        marginBottom: layout.spacing.lg,
        padding: layout.spacing.md,
        borderRadius: layout.radius.lg,
        backgroundColor: theme.colors.card,
      }}
    >
      <AppImage
        uri={episode.thumbnailUrl}
        width={thumbWidth}
        aspectRatio={16 / 9}
        borderRadius={layout.radius.sm}
      />
      <View style={{ flex: 1, marginLeft: layout.spacing.md, justifyContent: 'center' }}>
        <Text
          style={{
            color: theme.colors.primary,
            fontSize: layout.fontSize.sm,
            fontWeight: '600',
            marginBottom: layout.spacing.xs,
          }}
        >
          S{episode.seasonNumber} E{episode.episodeNumber}
        </Text>
        <Text
          style={{
            color: theme.colors.text,
            fontSize: layout.fontSize.md,
            fontWeight: '600',
            marginBottom: layout.spacing.xs,
          }}
          numberOfLines={2}
        >
          {episode.title}
        </Text>
        <Text style={{ color: theme.colors.textSecondary, fontSize: layout.fontSize.sm }}>
          {episode.duration}
        </Text>
      </View>
    </View>
  );
});

EpisodeCard.displayName = 'EpisodeCard';

export const EpisodeList: React.FC<EpisodeListProps> = React.memo(({ episodes }) => {
  const layout = useResponsiveLayout();
  const keyExtractor = useCallback((item: Episode) => item.id, []);

  const renderItem: ListRenderItem<Episode> = useCallback(
    ({ item }) => <EpisodeCard episode={item} />,
    []
  );

  if (episodes.length === 0) return null;

  return (
    <View style={{ paddingHorizontal: layout.spacing.lg, marginBottom: layout.spacing.xl }}>
      <SectionHeader title="Episodes" />
      <FlatList
        data={episodes}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        scrollEnabled={false}
        initialNumToRender={4}
        windowSize={3}
      />
    </View>
  );
});

EpisodeList.displayName = 'EpisodeList';
