import React, { useCallback } from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { HorizontalCarousel } from '@/components/common';
import type { ContentCategory, ContentItem, RootStackParamList } from '@/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface CategoryRowProps {
  category: ContentCategory;
  index: number;
  onItemPress: (item: ContentItem) => void;
}

export const CategoryRow: React.FC<CategoryRowProps> = React.memo(
  ({ category, index, onItemPress }) => {
    const navigation = useNavigation<NavigationProp>();

    const handleSeeAll = useCallback(() => {
      navigation.navigate('CategoryListing', {
        categoryId: category.id,
        categoryTitle: category.title,
      });
    }, [navigation, category.id, category.title]);

    return (
      <Animated.View entering={FadeInDown.delay(index * 100).duration(400)}>
        <HorizontalCarousel
          title={category.title}
          items={category.items}
          onItemPress={onItemPress}
          onSeeAll={handleSeeAll}
        />
      </Animated.View>
    );
  }
);

CategoryRow.displayName = 'CategoryRow';
