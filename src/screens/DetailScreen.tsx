import React, { useCallback } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp, NavigationProp } from '@react-navigation/native';
import {
  DetailHeader,
  useDetailScroll,
  EpisodeList,
  MetadataSection,
} from '@/components/detail';
import { HorizontalCarousel, ErrorState, DetailSkeleton } from '@/components/common';
import { useContentDetail } from '@/hooks';
import { useAppTheme } from '@/theme';
import { STRINGS } from '@/constants';
import { shareContent } from '@/utils/share';
import type { ContentItem, RootStackParamList } from '@/types';

type DetailRouteProp = RouteProp<RootStackParamList, 'Detail'>;

export const DetailScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const route = useRoute<DetailRouteProp>();
  const { contentId } = route.params;
  const { theme } = useAppTheme();
  const { data, status, error, retry } = useContentDetail(contentId);
  const { scrollY, scrollHandler } = useDetailScroll();

  const handleBack = useCallback(() => navigation.goBack(), [navigation]);
  const handleWatch = useCallback(() => {
    // Play content in production
  }, []);

  const handleSimilarPress = useCallback(
    (item: ContentItem) => {
      navigation.navigate('Detail', { contentId: item.id });
    },
    [navigation]
  );

  const handleShare = useCallback(async () => {
    if (!data) return;
    try {
      await shareContent(data);
    } catch {
      // User dismissed the share sheet
    }
  }, [data]);

  if (status === 'loading') {
    return (
      <View className="flex-1" style={{ backgroundColor: theme.colors.background }}>
        <DetailSkeleton />
      </View>
    );
  }

  if (status === 'error' || !data) {
    return (
      <View className="flex-1" style={{ backgroundColor: theme.colors.background }}>
        <ErrorState message={error ?? undefined} onRetry={retry} />
      </View>
    );
  }

  return (
    <View className="flex-1" style={{ backgroundColor: theme.colors.background }}>
      <Animated.ScrollView
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      >
        <DetailHeader
          content={data}
          scrollY={scrollY}
          onBack={handleBack}
          onWatch={handleWatch}
          onShare={handleShare}
        />

        <MetadataSection content={data} />

        {data.episodes && data.episodes.length > 0 && (
          <EpisodeList episodes={data.episodes} />
        )}

        {data.similarContent.length > 0 && (
          <View className="mb-8">
            <HorizontalCarousel
              title={STRINGS.detail.similar}
              items={data.similarContent}
              onItemPress={handleSimilarPress}
            />
          </View>
        )}
      </Animated.ScrollView>
    </View>
  );
};
