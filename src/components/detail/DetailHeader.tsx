import React from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedScrollHandler,
  interpolate,
  Extrapolation,
  type SharedValue,
} from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppImage } from '@/components/common';
import { useAppTheme } from '@/theme';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { GRADIENTS, STRINGS } from '@/constants';
import { platformSelect } from '@/utils/responsive';
import type { ContentDetail } from '@/types';

interface DetailHeaderProps {
  content: ContentDetail;
  scrollY: SharedValue<number>;
  onBack: () => void;
  onWatch: () => void;
  onShare: () => void;
}

export const DetailHeader: React.FC<DetailHeaderProps> = React.memo(
  ({ content, scrollY, onBack, onWatch, onShare }) => {
    const { theme } = useAppTheme();
    const insets = useSafeAreaInsets();
    const layout = useResponsiveLayout();
    const headerHeight = layout.detailHeaderHeight;

    const headerAnimatedStyle = useAnimatedStyle(() => {
      const opacity = interpolate(
        scrollY.value,
        [0, headerHeight * 0.5],
        [1, 0],
        Extrapolation.CLAMP
      );
      const translateY = interpolate(
        scrollY.value,
        [0, headerHeight],
        [0, -headerHeight * 0.3],
        Extrapolation.CLAMP
      );
      return { opacity, transform: [{ translateY }] };
    });

    const stickyHeaderStyle = useAnimatedStyle(() => {
      const opacity = interpolate(
        scrollY.value,
        [headerHeight * 0.6, headerHeight * 0.8],
        [0, 1],
        Extrapolation.CLAMP
      );
      return { opacity };
    });

    const iconButtonStyle = {
      width: layout.scale(40),
      height: layout.scale(40),
      borderRadius: layout.radius.full,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      backgroundColor: 'rgba(0,0,0,0.5)',
    };

    return (
      <View>
        <Animated.View style={[{ height: headerHeight, width: '100%' }, headerAnimatedStyle]}>
          <AppImage
            uri={content.bannerUrl}
            width="100%"
            height={headerHeight}
            borderRadius={0}
          />
          <LinearGradient
            colors={[...GRADIENTS.heroOverlay]}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
          />
        </Animated.View>

        <Animated.View
          style={[
            {
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              paddingTop: insets.top,
              paddingHorizontal: layout.spacing.lg,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              height: insets.top + layout.scale(56),
              backgroundColor: theme.colors.background,
            },
            stickyHeaderStyle,
          ]}
        >
          <Pressable onPress={onBack} hitSlop={layout.spacing.md}>
            <MaterialCommunityIcons
              name="arrow-left"
              size={layout.icon.md}
              color={theme.colors.text}
            />
          </Pressable>
          <Text
            style={{
              flex: 1,
              marginHorizontal: layout.spacing.md,
              color: theme.colors.text,
              fontSize: layout.fontSize.lg,
              fontWeight: '700',
            }}
            numberOfLines={1}
          >
            {content.title}
          </Text>
          <Pressable onPress={onShare} hitSlop={layout.spacing.md}>
            <MaterialCommunityIcons
              name="share-variant"
              size={layout.icon.md}
              color={theme.colors.text}
            />
          </Pressable>
        </Animated.View>

        <View
          style={{
            position: 'absolute',
            top: insets.top + layout.spacing.sm,
            left: layout.spacing.lg,
            right: layout.spacing.lg,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Pressable onPress={onBack} style={iconButtonStyle} hitSlop={layout.spacing.sm}>
            <MaterialCommunityIcons name="arrow-left" size={layout.icon.md} color="#FFF" />
          </Pressable>
          <Pressable onPress={onShare} style={iconButtonStyle} hitSlop={layout.spacing.sm}>
            <MaterialCommunityIcons name="share-variant" size={layout.icon.sm} color="#FFF" />
          </Pressable>
        </View>

        <View style={{ paddingHorizontal: layout.spacing.lg, }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: layout.fontSize.xxl,
              fontWeight: '700',
              marginBottom: layout.spacing.sm,
            }}
            numberOfLines={2}
          >
            {content.title}
          </Text>

          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: layout.spacing.sm,
              marginBottom: layout.spacing.md,
            }}
          >
            {content.genres.map((genre) => (
              <View
                key={genre}
                style={{
                  paddingHorizontal: layout.spacing.md,
                  paddingVertical: layout.spacing.xs,
                  borderRadius: layout.radius.full,
                  backgroundColor: theme.colors.card,
                  borderWidth: platformSelect({ ios: 0.5, android: 1, default: 1 }),
                  borderColor: theme.colors.border,
                }}
              >
                <Text style={{ color: theme.colors.textSecondary, fontSize: layout.fontSize.sm }}>
                  {genre}
                </Text>
              </View>
            ))}
          </View>

          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: layout.fontSize.sm,
              marginBottom: layout.spacing.lg,
            }}
          >
            {content.rating} · {content.year} · {content.language}
            {content.duration ? ` · ${content.duration}` : ''}
          </Text>

          <View style={{ flexDirection: 'row', gap: layout.spacing.md, marginBottom: layout.spacing.lg }}>
            <Pressable
              onPress={onWatch}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: layout.spacing.md,
                borderRadius: layout.radius.md,
                backgroundColor: theme.colors.primary,
              }}
            >
              <MaterialCommunityIcons name="play" size={layout.icon.sm} color="#FFF" />
              <Text
                style={{
                  color: '#FFF',
                  fontWeight: '700',
                  fontSize: layout.fontSize.md,
                  marginLeft: layout.spacing.sm,
                }}
              >
                {STRINGS.detail.watchNow}
              </Text>
            </Pressable>
            <Pressable
              style={{
                paddingHorizontal: layout.spacing.lg,
                paddingVertical: layout.spacing.md,
                borderRadius: layout.radius.md,
                borderWidth: platformSelect({ ios: 0.5, android: 1, default: 1 }),
                borderColor: theme.colors.border,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MaterialCommunityIcons name="download" size={layout.icon.sm} color={theme.colors.text} />
            </Pressable>
          </View>
        </View>
      </View>
    );
  }
);

DetailHeader.displayName = 'DetailHeader';

export const useDetailScroll = () => {
  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  return { scrollY, scrollHandler };
};
