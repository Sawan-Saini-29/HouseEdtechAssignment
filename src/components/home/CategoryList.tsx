import React, { useCallback, useEffect, useRef } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme';
import { CategoryRow } from './CategoryRow';
import type { ContentCategory, ContentItem } from '@/types';

interface CategoryListProps {
  categories: ContentCategory[];
  onItemPress: (item: ContentItem) => void;
  onEndReached: () => void;
  isLoadingMore: boolean;
  hasMore: boolean;
}

export const CategoryList: React.FC<CategoryListProps> = React.memo(
  ({ categories, onItemPress, onEndReached, isLoadingMore, hasMore }) => {
    const { theme } = useAppTheme();
    const endReachedRef = useRef(false);

    useEffect(() => {
      endReachedRef.current = false;
    }, [categories.length, hasMore, isLoadingMore]);

    const handleEndReached = useCallback(() => {
      if (!hasMore || isLoadingMore || endReachedRef.current) return;
      endReachedRef.current = true;
      onEndReached();
    }, [hasMore, isLoadingMore, onEndReached]);

    const renderCategory = useCallback(
      (category: ContentCategory, index: number) => (
        <CategoryRow
          key={category.id}
          category={category}
          index={index}
          onItemPress={onItemPress}
        />
      ),
      [onItemPress]
    );

  return (
    <View>
      {categories.map(renderCategory)}
      {isLoadingMore && (
        <View className="py-4 items-center">
          <ActivityIndicator color={theme.colors.primary} />
        </View>
      )}
      {hasMore && !isLoadingMore && categories.length > 0 && (
        <View onLayout={handleEndReached} className="h-1" />
      )}
    </View>
  );
  }
);

CategoryList.displayName = 'CategoryList';
