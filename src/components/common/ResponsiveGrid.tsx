import React, { useCallback } from 'react';
import { View, FlatList, type ListRenderItem, type StyleProp, type ViewStyle } from 'react-native';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';

interface ResponsiveGridProps<T> {
  data: T[];
  keyExtractor: (item: T, index: number) => string;
  renderItem: (item: T, index: number) => React.ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
  ListHeaderComponent?: React.ReactElement | null;
  onEndReached?: () => void;
  onEndReachedThreshold?: number;
}

export function ResponsiveGrid<T>({
  data,
  keyExtractor,
  renderItem,
  contentContainerStyle,
  ListHeaderComponent,
  onEndReached,
  onEndReachedThreshold = 0.4,
}: ResponsiveGridProps<T>) {
  const { gridColumns, gridPadding, gridGap } = useResponsiveLayout();

  const flatRenderItem: ListRenderItem<T> = useCallback(
    ({ item, index }) => (
      <View
        style={{
          flex: 1,
          paddingHorizontal: gridGap / 2,
          marginBottom: gridGap,
        }}
      >
        {renderItem(item, index)}
      </View>
    ),
    [gridGap, gridColumns, renderItem]
  );

  const columnWrapperStyle = {
    paddingHorizontal: gridPadding - gridGap / 2,
  };

  return (
    <FlatList
      data={data}
      keyExtractor={keyExtractor}
      renderItem={flatRenderItem}
      numColumns={gridColumns}
      columnWrapperStyle={gridColumns > 1 ? columnWrapperStyle : undefined}
      contentContainerStyle={contentContainerStyle}
      showsVerticalScrollIndicator={false}
      ListHeaderComponent={ListHeaderComponent}
      onEndReached={onEndReached}
      onEndReachedThreshold={onEndReachedThreshold}
      extraData={gridColumns}
    />
  );
}
