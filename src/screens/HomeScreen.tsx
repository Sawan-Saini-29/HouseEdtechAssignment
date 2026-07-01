import React, { useCallback, useMemo } from 'react';
import { View, RefreshControl } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  HeroBanner,
  HomeSkeleton,
  ErrorState,
} from '@/components/common';
import { TabScreenHeader } from '@/components/navigation';
import { CategoryList } from '@/components/home';
import { useHomeFeed, useInfiniteCategories } from '@/hooks';
import { useAppTheme } from '@/theme';
import { STRINGS } from '@/constants';
import type { ContentItem, HeroContent, RootStackParamList } from '@/types';

const TAB_BAR_OFFSET = 120;

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useAppTheme();
  const { data, status, error, refresh, isRefreshing } = useHomeFeed();
  const {
    categories,
    loadMore,
    isLoadingMore,
    hasMore,
  } = useInfiniteCategories();

  const handleItemPress = useCallback(
    (item: ContentItem) => {
      navigation.navigate('Detail', { contentId: item.id });
    },
    [navigation]
  );

  const handleHeroWatch = useCallback(
    (item: HeroContent) => {
      navigation.navigate('Detail', { contentId: item.id });
    },
    [navigation]
  );

  const displayCategories = useMemo(() => {
    const source = categories.length > 0 ? categories : (data?.categories ?? []);
    const seen = new Set<string>();
    return source.filter((category) => {
      if (seen.has(category.id)) return false;
      seen.add(category.id);
      return true;
    });
  }, [categories, data?.categories]);

  if (status === 'loading' && !data) {
    return (
      <View className="flex-1" style={{ backgroundColor: theme.colors.background }}>
        <HomeSkeleton />
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View className="flex-1" style={{ backgroundColor: theme.colors.background }}>
        <ErrorState message={error ?? undefined} onRetry={refresh} />
      </View>
    );
  }

  return (
    <View className="flex-1" style={{ backgroundColor: theme.colors.background }}>
      <TabScreenHeader title={STRINGS.app.name} subtitle={STRINGS.app.tagline} />
      <Animated.ScrollView
        entering={FadeIn.duration(400)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: TAB_BAR_OFFSET }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
      >
        {data?.heroes && data.heroes.length > 0 && (
          <HeroBanner heroes={data.heroes} onWatchPress={handleHeroWatch} />
        )}

        <CategoryList
          categories={displayCategories}
          onItemPress={handleItemPress}
          onEndReached={loadMore}
          isLoadingMore={isLoadingMore}
          hasMore={hasMore}
        />

        <View className="h-8" />
      </Animated.ScrollView>
    </View>
  );
};
