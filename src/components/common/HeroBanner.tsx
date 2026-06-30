import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  Platform,
  FlatList,
  type ListRenderItem,
  type NativeSyntheticEvent,
  type NativeScrollEvent,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn } from 'react-native-reanimated';
import { AppImage } from './AppImage';
import { useAppTheme } from '@/theme';
import { APP_CONFIG, GRADIENTS, STRINGS } from '@/constants';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import type { HeroContent } from '@/types';

interface HeroBannerProps {
  heroes: HeroContent[];
  onWatchPress: (item: HeroContent) => void;
  onAddToListPress?: (item: HeroContent) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = React.memo(
  ({ heroes, onWatchPress, onAddToListPress }) => {
    const { theme } = useAppTheme();
    const layout = useResponsiveLayout();
    const flatListRef = useRef<FlatList<HeroContent>>(null);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const activeIndexRef = useRef(0);
    const [activeIndex, setActiveIndex] = useState(0);

    const activeHero = heroes[activeIndex] ?? heroes[0];

    const setIndex = useCallback((index: number) => {
      activeIndexRef.current = index;
      setActiveIndex(index);
    }, []);

    const clearAutoScroll = useCallback(() => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }, []);

    const startAutoScroll = useCallback(() => {
      clearAutoScroll();
      if (heroes.length <= 1) return;

      timerRef.current = setInterval(() => {
        const next = (activeIndexRef.current + 1) % heroes.length;
        flatListRef.current?.scrollToIndex({ index: next, animated: true });
      }, APP_CONFIG.HERO_AUTO_PLAY_INTERVAL);
    }, [clearAutoScroll, heroes.length]);

    useEffect(() => {
      startAutoScroll();
      return clearAutoScroll;
    }, [startAutoScroll, clearAutoScroll]);

    const handleScrollEnd = useCallback(
      (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const index = Math.round(
          event.nativeEvent.contentOffset.x / layout.screenWidth
        );
        if (index >= 0 && index < heroes.length) {
          setIndex(index);
        }
        startAutoScroll();
      },
      [heroes.length, layout.screenWidth, setIndex, startAutoScroll]
    );

    const handleWatch = useCallback(() => {
      if (activeHero) onWatchPress(activeHero);
    }, [activeHero, onWatchPress]);

    const handleAddToList = useCallback(() => {
      if (activeHero) onAddToListPress?.(activeHero);
    }, [activeHero, onAddToListPress]);

    const handleDotPress = useCallback(
      (index: number) => {
        setIndex(index);
        flatListRef.current?.scrollToIndex({ index, animated: true });
        startAutoScroll();
      },
      [setIndex, startAutoScroll]
    );

    const renderSlide: ListRenderItem<HeroContent> = useCallback(
      ({ item }) => (
        <View style={{ width: layout.screenWidth, height: layout.heroHeight }}>
          <AppImage
            uri={item.bannerUrl}
            width="100%"
            height={layout.heroHeight}
            borderRadius={0}
          />
          <LinearGradient
            colors={[...GRADIENTS.heroOverlay]}
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
          />
        </View>
      ),
      [layout.screenWidth, layout.heroHeight]
    );

    const keyExtractor = useCallback((item: HeroContent) => item.id, []);

    const getItemLayout = useCallback(
      (_: unknown, index: number) => ({
        length: layout.screenWidth,
        offset: layout.screenWidth * index,
        index,
      }),
      [layout.screenWidth]
    );

    if (!activeHero) return null;

    return (
      <Animated.View entering={FadeIn.duration(600)} style={{ width: '100%' }}>
        <View style={{ height: layout.heroHeight, position: 'relative' }}>
          <FlatList
            ref={flatListRef}
            data={heroes}
            renderItem={renderSlide}
            keyExtractor={keyExtractor}
            horizontal
            pagingEnabled
            bounces={false}
            showsHorizontalScrollIndicator={false}
            getItemLayout={getItemLayout}
            onScrollBeginDrag={clearAutoScroll}
            onMomentumScrollEnd={handleScrollEnd}
            onScrollToIndexFailed={(info) => {
              setTimeout(() => {
                flatListRef.current?.scrollToIndex({
                  index: info.index,
                  animated: true,
                });
              }, 100);
            }}
            extraData={activeIndex}
          />

          <View
            pointerEvents="box-none"
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              paddingHorizontal: layout.spacing.lg,
              paddingBottom: layout.spacing.xl,
            }}
          >
            {activeHero.isPremium && (
              <View
                style={{
                  alignSelf: 'flex-start',
                  paddingHorizontal: layout.spacing.sm,
                  paddingVertical: layout.spacing.xs,
                  borderRadius: layout.radius.sm,
                  backgroundColor: theme.colors.accent,
                  marginBottom: layout.spacing.sm,
                }}
              >
                <Text style={{ color: '#FFF', fontSize: layout.fontSize.xs, fontWeight: '700' }}>
                  {STRINGS.common.premium}
                </Text>
              </View>
            )}

            {activeHero.isLive && (
              <View
                style={{
                  alignSelf: 'flex-start',
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: layout.spacing.sm,
                  paddingVertical: layout.spacing.xs,
                  borderRadius: layout.radius.sm,
                  backgroundColor: theme.colors.error,
                  marginBottom: layout.spacing.sm,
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

            <Text
              style={{
                color: '#FFFFFF',
                fontSize: layout.fontSize.hero,
                fontWeight: '700',
                marginBottom: layout.spacing.xs,
              }}
              numberOfLines={2}
            >
              {activeHero.title}
            </Text>

            {activeHero.subtitle && (
              <Text
                style={{
                  color: theme.colors.primary,
                  fontSize: layout.fontSize.md,
                  fontWeight: '600',
                  marginBottom: layout.spacing.xs,
                }}
                numberOfLines={1}
              >
                {activeHero.subtitle}
              </Text>
            )}

            <Text
              style={{
                color: 'rgba(255,255,255,0.8)',
                fontSize: layout.fontSize.sm,
                marginBottom: layout.spacing.sm,
              }}
              numberOfLines={1}
            >
              {activeHero.genres.join(' · ')} · {activeHero.rating} · {activeHero.year} ·{' '}
              {activeHero.language}
            </Text>

            <Text
              style={{
                color: 'rgba(255,255,255,0.75)',
                fontSize: layout.fontSize.md,
                lineHeight: layout.fontSize.md * 1.4,
                marginBottom: layout.spacing.md,
              }}
              numberOfLines={2}
            >
              {activeHero.description}
            </Text>

            <View style={{ flexDirection: 'row', gap: layout.spacing.md }} pointerEvents="auto">
              <Pressable
                onPress={handleWatch}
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
                <Text style={{ color: '#FFF', fontWeight: '700', fontSize: layout.fontSize.md }}>
                  ▶  {activeHero.ctaLabel}
                </Text>
              </Pressable>

              <Pressable
                onPress={handleAddToList}
                style={{
                  paddingHorizontal: layout.spacing.lg,
                  paddingVertical: layout.spacing.md,
                  borderRadius: layout.radius.md,
                  borderWidth: Platform.select({ ios: 0.5, android: 1, default: 1 }),
                  borderColor: 'rgba(255,255,255,0.35)',
                  backgroundColor: 'rgba(255,255,255,0.12)',
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={{
                    color: '#FFFFFF',
                    fontWeight: '600',
                    fontSize: layout.fontSize.md,
                  }}
                >
                  {STRINGS.home.addToList}
                </Text>
              </Pressable>
            </View>

            {heroes.length > 1 && (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: layout.spacing.md,
                }}
              >
                {heroes.map((hero, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <Pressable
                      key={hero.id}
                      onPress={() => handleDotPress(index)}
                      hitSlop={10}
                      style={{ paddingHorizontal: layout.spacing.xs }}
                    >
                      <View
                        style={{
                          width: isActive ? layout.scale(22) : layout.scale(8),
                          height: layout.scale(8),
                          borderRadius: layout.radius.full,
                          backgroundColor: isActive
                            ? theme.colors.primary
                            : 'rgba(255,255,255,0.55)',
                        }}
                      />
                    </Pressable>
                  );
                })}
              </View>
            )}
          </View>
        </View>
      </Animated.View>
    );
  }
);

HeroBanner.displayName = 'HeroBanner';
