import React, { useCallback, useMemo } from 'react';
import { FlatList, View, type ListRenderItem } from 'react-native';
import { ContentCard } from './ContentCard';
import { SectionHeader } from './SectionHeader';
import { LIST_CONFIG } from '@/constants';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import type { ContentItem } from '@/types';

interface HorizontalCarouselProps {
  title: string;
  items: ContentItem[];
  onItemPress: (item: ContentItem) => void;
  onSeeAll?: () => void;
}

export const HorizontalCarousel: React.FC<HorizontalCarouselProps> = React.memo(
  ({ title, items, onItemPress, onSeeAll }) => {
    const layout = useResponsiveLayout();
    const { carouselItemWidth, carouselGap } = layout;

    const keyExtractor = useCallback((item: ContentItem) => item.id, []);

    const renderItem: ListRenderItem<ContentItem> = useCallback(
      ({ item }) => (
        <ContentCard
          item={item}
          onPress={onItemPress}
          width={layout.carouselItemWidth}
          height={layout.carouselItemHeight}
        />
      ),
      [onItemPress, layout.carouselItemWidth, layout.carouselItemHeight]
    );

    const getItemLayout = useCallback(
      (_: unknown, index: number) => ({
        length: carouselItemWidth + carouselGap,
        offset: (carouselItemWidth + carouselGap) * index,
        index,
      }),
      [carouselItemWidth, carouselGap]
    );

    const contentContainerStyle = useMemo(
      () => ({ paddingHorizontal: layout.spacing.lg }),
      [layout.spacing.lg]
    );

    if (items.length === 0) return null;

    return (
      <View style={{ marginBottom: layout.spacing.xl }}>
        {title ? <SectionHeader title={title} onSeeAll={onSeeAll} /> : null}
        <FlatList
          data={items}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={contentContainerStyle}
          initialNumToRender={LIST_CONFIG.INITIAL_NUM_TO_RENDER}
          maxToRenderPerBatch={LIST_CONFIG.MAX_TO_RENDER_PER_BATCH}
          windowSize={LIST_CONFIG.WINDOW_SIZE}
          getItemLayout={getItemLayout}
          extraData={carouselItemWidth}
          removeClippedSubviews
        />
      </View>
    );
  }
);

HorizontalCarousel.displayName = 'HorizontalCarousel';
