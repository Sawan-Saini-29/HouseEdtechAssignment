import React, { useCallback, useMemo } from 'react';
import { View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp, NavigationProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ContentCard,
  ErrorState,
  EmptyState,
  CategoryGridSkeleton,
  ScreenHeader,
  ResponsiveGrid,
} from '@/components/common';
import { useCategoryContent } from '@/hooks';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppTheme } from '@/theme';
import type { ContentItem, RootStackParamList } from '@/types';

type CategoryRouteProp = RouteProp<RootStackParamList, 'CategoryListing'>;

export const CategoryScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const route = useRoute<CategoryRouteProp>();
  const { categoryId, categoryTitle } = route.params;
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const layout = useResponsiveLayout();
  const { data, status, error, retry } = useCategoryContent(categoryId);

  const handleBack = useCallback(() => navigation.goBack(), [navigation]);

  const handleItemPress = useCallback(
    (item: ContentItem) => {
      navigation.navigate('Detail', { contentId: item.id });
    },
    [navigation]
  );

  const renderGridItem = useCallback(
    (item: ContentItem) => (
      <ContentCard item={item} onPress={handleItemPress} variant="grid" />
    ),
    [handleItemPress]
  );

  const keyExtractor = useCallback((item: ContentItem) => item.id, []);

  const contentContainerStyle = useMemo(
    () => ({
      paddingTop: layout.spacing.md,
      paddingBottom: insets.bottom + layout.spacing.lg,
    }),
    [insets.bottom, layout.spacing.md, layout.spacing.lg]
  );

  if (status === 'loading') {
    return <CategoryGridSkeleton />;
  }

  if (status === 'error' || !data) {
    return (
      <View className="flex-1" style={{ backgroundColor: theme.colors.background }}>
        <ScreenHeader title={categoryTitle} onBack={handleBack} />
        <ErrorState message={error ?? undefined} onRetry={retry} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenHeader title={categoryTitle} onBack={handleBack} />

      {data.items.length === 0 ? (
        <EmptyState />
      ) : (
        <ResponsiveGrid
          data={data.items}
          keyExtractor={keyExtractor}
          renderItem={renderGridItem}
          contentContainerStyle={contentContainerStyle}
        />
      )}
    </View>
  );
};
