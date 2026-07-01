import React, { useCallback } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { HorizontalCarousel } from '@/components/common';
import { TabScreenHeader } from '@/components/navigation';
import { useSportsFeed } from '@/hooks';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppTheme } from '@/theme';
import { STRINGS } from '@/constants';
import type { ContentItem, RootStackParamList } from '@/types';

const TAB_BAR_OFFSET = 120;

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const SportsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { theme } = useAppTheme();
  const layout = useResponsiveLayout();
  const { data } = useSportsFeed();

  const handleItemPress = useCallback(
    (item: ContentItem) => {
      navigation.navigate('Detail', { contentId: item.id });
    },
    [navigation]
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <TabScreenHeader title={STRINGS.tabs.sports} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + TAB_BAR_OFFSET }}
      >
        {data.liveMatches.length > 0 && (
          <Animated.View entering={FadeInDown.duration(400)}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: layout.spacing.lg,
                marginBottom: layout.spacing.sm,
              }}
            >
              <View
                style={{
                  width: layout.scale(8),
                  height: layout.scale(8),
                  borderRadius: layout.radius.full,
                  backgroundColor: theme.colors.error,
                  marginRight: layout.spacing.sm,
                }}
              />
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: layout.fontSize.lg,
                  fontWeight: '700',
                }}
              >
                Live Now
              </Text>
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: layout.fontSize.sm,
                  marginLeft: layout.spacing.sm,
                }}
              >
                {data.liveMatches.length} matches
              </Text>
            </View>
            <HorizontalCarousel
              title=""
              items={data.liveMatches}
              onItemPress={handleItemPress}
            />
          </Animated.View>
        )}

        {data.categories.map((category, index) => (
          <Animated.View
            key={category.id}
            entering={FadeInDown.delay((index + 1) * 100).duration(400)}
          >
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: layout.spacing.lg,
                marginTop: layout.spacing.lg,
                marginBottom: layout.spacing.sm,
              }}
            >
              <MaterialCommunityIcons
                name={category.icon as keyof typeof MaterialCommunityIcons.glyphMap}
                size={layout.icon.md}
                color={theme.colors.primary}
                style={{ marginRight: layout.spacing.sm }}
              />
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: layout.fontSize.lg,
                  fontWeight: '700',
                }}
              >
                {category.title}
              </Text>
            </View>
            <HorizontalCarousel
              title=""
              items={category.items}
              onItemPress={handleItemPress}
            />
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
};
