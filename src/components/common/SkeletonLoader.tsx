import React, { useEffect } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { useAppTheme } from '@/theme';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { APP_CONFIG } from '@/constants';
import { platformSelect } from '@/utils/responsive';

interface SkeletonLoaderProps {
  width?: number | `${number}%`;
  height?: number;
  flex?: number;
  aspectRatio?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = React.memo(
  ({ width = '100%', height, flex, aspectRatio, borderRadius, style }) => {
    const { theme } = useAppTheme();
    const layout = useResponsiveLayout();
    const shimmer = useSharedValue(0);
    const resolvedRadius = borderRadius ?? layout.radius.md;
    const numericWidth = typeof width === 'number' ? width : layout.screenWidth;

    useEffect(() => {
      shimmer.value = withRepeat(
        withTiming(1, { duration: APP_CONFIG.SKELETON_ANIMATION_DURATION }),
        -1,
        false
      );
    }, [shimmer]);

    const shimmerStyle = useAnimatedStyle(() => ({
      transform: [
        {
          translateX: interpolate(shimmer.value, [0, 1], [-numericWidth, numericWidth]),
        },
      ],
    }));

    return (
      <View
        style={[
          {
            width,
            height,
            flex,
            aspectRatio,
            borderRadius: resolvedRadius,
            backgroundColor: theme.colors.skeleton,
            overflow: 'hidden',
          },
          style,
        ]}
      >
        <Animated.View style={[{ width: '100%', height: '100%' }, shimmerStyle]}>
          <LinearGradient
            colors={['transparent', `${theme.colors.border}99`, 'transparent']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={{ flex: 1, width: numericWidth * 2 }}
          />
        </Animated.View>
      </View>
    );
  }
);

SkeletonLoader.displayName = 'SkeletonLoader';

interface SkeletonCardProps {
  flex?: boolean;
  width?: number;
  height?: number;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = React.memo(
  ({ flex, width, height }) => {
    const layout = useResponsiveLayout();

    if (flex) {
      return (
        <View style={{ flex: 1, width: '100%' }}>
          <SkeletonLoader aspectRatio={layout.gridItemAspectRatio} borderRadius={layout.radius.lg} />
          <SkeletonLoader height={layout.fontSize.md} width="85%" style={{ marginTop: layout.spacing.sm }} />
          <SkeletonLoader height={layout.fontSize.sm} width="55%" style={{ marginTop: layout.spacing.xs }} />
        </View>
      );
    }

    const cardWidth = width ?? layout.carouselItemWidth;
    const cardHeight = height ?? layout.carouselItemHeight;

    return (
      <View style={{ width: cardWidth, marginRight: layout.carouselGap }}>
        <SkeletonLoader width={cardWidth} height={cardHeight} borderRadius={layout.radius.lg} />
        <SkeletonLoader
          width="85%"
          height={layout.fontSize.md}
          style={{ marginTop: layout.spacing.sm }}
        />
        <SkeletonLoader
          width="55%"
          height={layout.fontSize.sm}
          style={{ marginTop: layout.spacing.xs }}
        />
      </View>
    );
  }
);

SkeletonCard.displayName = 'SkeletonCard';

export const HeroSkeleton: React.FC = React.memo(() => {
  const { theme } = useAppTheme();
  const layout = useResponsiveLayout();

  return (
    <View style={{ width: '100%', height: layout.heroHeight, backgroundColor: theme.colors.surface }}>
      <SkeletonLoader width="100%" height={layout.heroHeight} borderRadius={0} />
      <View
        style={{
          position: 'absolute',
          bottom: layout.spacing.xl,
          left: layout.spacing.lg,
          right: layout.spacing.lg,
        }}
      >
        <SkeletonLoader width="72%" height={layout.fontSize.hero} borderRadius={layout.radius.sm} />
        <SkeletonLoader
          width="48%"
          height={layout.fontSize.md}
          borderRadius={layout.radius.sm}
          style={{ marginTop: layout.spacing.md }}
        />
        <View style={{ flexDirection: 'row', marginTop: layout.spacing.lg, gap: layout.spacing.md }}>
          <SkeletonLoader
            width={layout.wp(35)}
            height={layout.scale(44)}
            borderRadius={layout.radius.md}
          />
          <SkeletonLoader
            width={layout.wp(26)}
            height={layout.scale(44)}
            borderRadius={layout.radius.md}
          />
        </View>
      </View>
    </View>
  );
});

HeroSkeleton.displayName = 'HeroSkeleton';

export const CategoryRowSkeleton: React.FC = React.memo(() => {
  const layout = useResponsiveLayout();
  const visibleCards = Math.ceil(
    layout.screenWidth / (layout.carouselItemWidth + layout.carouselGap)
  ) + 1;

  return (
    <View style={{ marginBottom: layout.spacing.xl }}>
      <SkeletonLoader
        width={layout.wp(48)}
        height={layout.fontSize.lg}
        borderRadius={layout.radius.sm}
        style={{ marginLeft: layout.spacing.lg, marginBottom: layout.spacing.md }}
      />
      <View style={{ flexDirection: 'row', paddingLeft: layout.spacing.lg }}>
        {Array.from({ length: visibleCards }).map((_, i) => (
          <SkeletonCard key={i} width={layout.carouselItemWidth} height={layout.carouselItemHeight} />
        ))}
      </View>
    </View>
  );
});

CategoryRowSkeleton.displayName = 'CategoryRowSkeleton';

export const HomeSkeleton: React.FC = React.memo(() => (
  <View style={{ flex: 1 }}>
    <HeroSkeleton />
    {Array.from({ length: 3 }).map((_, i) => (
      <CategoryRowSkeleton key={i} />
    ))}
  </View>
));

HomeSkeleton.displayName = 'HomeSkeleton';

interface CategoryGridSkeletonProps {
  rows?: number;
}

export const CategoryGridSkeleton: React.FC<CategoryGridSkeletonProps> = React.memo(
  ({ rows = 4 }) => {
    const { theme } = useAppTheme();
    const insets = useSafeAreaInsets();
    const layout = useResponsiveLayout();
    const { gridColumns, gridPadding, gridGap } = layout;
    const totalItems = gridColumns * rows;

    return (
      <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: layout.spacing.lg,
            paddingBottom: layout.spacing.md,
            paddingTop: insets.top + layout.spacing.sm,
            borderBottomWidth: platformSelect({ ios: 0.5, android: 1, default: 1 }),
            borderBottomColor: theme.colors.border,
          }}
        >
          <SkeletonLoader
            width={layout.scale(40)}
            height={layout.scale(40)}
            borderRadius={layout.radius.full}
          />
          <SkeletonLoader
            width="50%"
            height={layout.fontSize.lg}
            style={{ marginLeft: layout.spacing.md, flex: 1 }}
          />
        </View>

        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            paddingHorizontal: gridPadding - gridGap / 2,
            paddingTop: layout.spacing.lg,
          }}
        >
          {Array.from({ length: totalItems }).map((_, i) => (
            <View
              key={i}
              style={{
                width: `${100 / gridColumns}%`,
                paddingHorizontal: gridGap / 2,
                marginBottom: gridGap,
              }}
            >
              <SkeletonCard flex />
            </View>
          ))}
        </View>
      </View>
    );
  }
);

CategoryGridSkeleton.displayName = 'CategoryGridSkeleton';

export const DetailSkeleton: React.FC = React.memo(() => {
  const { theme } = useAppTheme();
  const layout = useResponsiveLayout();

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <SkeletonLoader width="100%" height={layout.detailHeaderHeight} borderRadius={0} />

      <View style={{ paddingHorizontal: layout.spacing.lg, marginTop: -layout.spacing.xxl }}>
        <SkeletonLoader width="80%" height={layout.fontSize.xxl} borderRadius={layout.radius.sm} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: layout.spacing.sm, marginTop: layout.spacing.lg }}>
          <SkeletonLoader width={layout.scale(64)} height={layout.scale(26)} borderRadius={layout.radius.full} />
          <SkeletonLoader width={layout.scale(72)} height={layout.scale(26)} borderRadius={layout.radius.full} />
          <SkeletonLoader width={layout.scale(56)} height={layout.scale(26)} borderRadius={layout.radius.full} />
        </View>
        <SkeletonLoader
          width="60%"
          height={layout.fontSize.sm}
          style={{ marginTop: layout.spacing.md }}
        />
        <View style={{ flexDirection: 'row', gap: layout.spacing.md, marginTop: layout.spacing.lg }}>
          <SkeletonLoader
            height={layout.scale(48)}
            style={{ flex: 1 }}
            borderRadius={layout.radius.md}
          />
          <SkeletonLoader width={layout.scale(52)} height={layout.scale(48)} borderRadius={layout.radius.md} />
        </View>
      </View>

      <View style={{ paddingHorizontal: layout.spacing.lg, marginTop: layout.spacing.xl }}>
        <SkeletonLoader width="100%" height={layout.fontSize.md} />
        <SkeletonLoader width="95%" height={layout.fontSize.md} style={{ marginTop: layout.spacing.sm }} />
        <SkeletonLoader width="88%" height={layout.fontSize.md} style={{ marginTop: layout.spacing.sm }} />
        <SkeletonLoader width="70%" height={layout.fontSize.md} style={{ marginTop: layout.spacing.sm }} />
      </View>
    </View>
  );
});

DetailSkeleton.displayName = 'DetailSkeleton';
