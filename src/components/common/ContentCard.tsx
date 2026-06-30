import React, { useCallback } from 'react';
import { View, Text, Pressable, Platform, type StyleProp, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { AppImage } from './AppImage';
import { useAppTheme } from '@/theme';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { STRINGS } from '@/constants';
import type { ContentItem } from '@/types';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ContentCardProps {
  item: ContentItem;
  onPress: (item: ContentItem) => void;
  width?: number;
  height?: number;
  variant?: 'carousel' | 'grid';
  style?: StyleProp<ViewStyle>;
}

export const ContentCard: React.FC<ContentCardProps> = React.memo(
  ({ item, onPress, width, height, variant = 'carousel', style }) => {
    const { theme } = useAppTheme();
    const layout = useResponsiveLayout();
    const scale = useSharedValue(1);
    const isGrid = variant === 'grid';
    const borderRadius = isGrid ? layout.radius.lg : layout.radius.md;

    const cardWidth = width ?? layout.carouselItemWidth;
    const cardHeight = height ?? layout.carouselItemHeight;

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const cardShadow = Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: layout.scale(3) },
        shadowOpacity: 0.2,
        shadowRadius: layout.scale(5),
      },
      android: { elevation: layout.scale(4) },
      default: {},
    });

    const handlePressIn = useCallback(() => {
      scale.value = withSpring(0.96, { damping: 15, stiffness: 300 });
    }, [scale]);

    const handlePressOut = useCallback(() => {
      scale.value = withSpring(1, { damping: 15, stiffness: 300 });
    }, [scale]);

    const handlePress = useCallback(() => {
      onPress(item);
    }, [onPress, item]);

    const subtitle = [item.year, ...item.genres.slice(0, 2)].join(' · ');

    return (
      <AnimatedPressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          isGrid
            ? { width: '100%' }
            : {
                width: cardWidth,
                marginRight: layout.carouselGap,
              },
          animatedStyle,
          style,
        ]}
      >
        <View
          style={[
            {
              width: '100%',
              borderRadius,
              borderWidth: Platform.select({ ios: 0.5, android: 1, default: 1 }),
              borderColor: theme.colors.border,
              backgroundColor: theme.colors.card,
              overflow: 'hidden',
            },
            cardShadow,
          ]}
        >
          <AppImage
            uri={item.thumbnailUrl}
            width={isGrid ? '100%' : cardWidth}
            height={isGrid ? undefined : cardHeight}
            aspectRatio={isGrid ? layout.gridItemAspectRatio : undefined}
            borderRadius={borderRadius}
          />

          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.6)']}
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: isGrid ? '45%' : cardHeight * 0.45,
            }}
          />

          {item.isLive && (
            <View
              style={{
                position: 'absolute',
                top: layout.spacing.sm,
                left: layout.spacing.sm,
                paddingHorizontal: layout.spacing.sm,
                paddingVertical: layout.spacing.xs,
                borderRadius: layout.radius.sm,
                backgroundColor: theme.colors.error,
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  width: layout.scale(6),
                  height: layout.scale(6),
                  borderRadius: layout.radius.full,
                  backgroundColor: '#FFF',
                  marginRight: layout.spacing.xs,
                }}
              />
              <Text style={{ color: '#FFF', fontSize: layout.fontSize.xs, fontWeight: '700' }}>
                {STRINGS.common.live}
              </Text>
            </View>
          )}

          {item.isPremium && !item.isLive && (
            <View
              style={{
                position: 'absolute',
                top: layout.spacing.sm,
                right: layout.spacing.sm,
                paddingHorizontal: layout.spacing.sm,
                paddingVertical: layout.spacing.xs,
                borderRadius: layout.radius.sm,
                backgroundColor: theme.colors.accent,
              }}
            >
              <Text style={{ color: '#FFF', fontSize: layout.fontSize.xs, fontWeight: '700' }}>
                {STRINGS.common.premium}
              </Text>
            </View>
          )}

          <View
            style={{
              position: 'absolute',
              bottom: layout.spacing.sm,
              right: layout.spacing.sm,
              paddingHorizontal: layout.spacing.sm,
              paddingVertical: layout.spacing.xs,
              borderRadius: layout.radius.sm,
              backgroundColor: 'rgba(0,0,0,0.65)',
            }}
          >
            <Text style={{ color: '#FFF', fontSize: layout.fontSize.xs, fontWeight: '600' }}>
              {item.rating}
            </Text>
          </View>

          {item.matchScore && (
            <View
              style={{
                position: 'absolute',
                bottom: layout.spacing.sm,
                left: layout.spacing.sm,
                right: layout.scale(36),
                paddingHorizontal: layout.spacing.sm,
                paddingVertical: layout.spacing.xs,
                borderRadius: layout.radius.sm,
                backgroundColor: 'rgba(0,0,0,0.75)',
              }}
            >
              <Text
                style={{ color: '#FFF', fontSize: layout.fontSize.sm, fontWeight: '600' }}
                numberOfLines={1}
              >
                {item.matchScore}
              </Text>
            </View>
          )}
        </View>

        <Text
          style={{
            color: theme.colors.text,
            fontSize: layout.fontSize.md,
            fontWeight: '600',
            marginTop: layout.spacing.sm,
          }}
          numberOfLines={isGrid ? 2 : 1}
        >
          {item.title}
        </Text>
        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: layout.fontSize.sm,
            marginTop: layout.spacing.xs,
          }}
          numberOfLines={1}
        >
          {subtitle}
        </Text>
      </AnimatedPressable>
    );
  }
);

ContentCard.displayName = 'ContentCard';
