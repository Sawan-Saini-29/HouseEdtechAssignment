import React, { useCallback } from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { ScreenHeader, ContentCard, EmptyState, ResponsiveGrid } from '@/components/common';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppTheme } from '@/theme';
import { STRINGS } from '@/constants';
import { MOCK_WATCHLIST_ITEMS } from '@/services/mock/settingsData';
import type { ContentItem, RootStackParamList } from '@/types';

export const WatchlistScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { theme } = useAppTheme();
  const layout = useResponsiveLayout();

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

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenHeader title={STRINGS.profile.watchlist} onBack={handleBack} />

      {MOCK_WATCHLIST_ITEMS.length === 0 ? (
        <EmptyState
          title="Your watchlist is empty"
          message="Save titles you want to watch later from the detail screen."
          icon="bookmark-outline"
        />
      ) : (
        <ResponsiveGrid
          data={MOCK_WATCHLIST_ITEMS}
          keyExtractor={keyExtractor}
          renderItem={renderGridItem}
          contentContainerStyle={{
            paddingTop: layout.spacing.md,
            paddingBottom: layout.spacing.xl,
          }}
        />
      )}
    </View>
  );
};
