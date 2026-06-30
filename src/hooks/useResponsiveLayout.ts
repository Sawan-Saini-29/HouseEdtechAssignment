import { useMemo } from 'react';
import { Platform, useWindowDimensions } from 'react-native';
import {
  CARD_ASPECT_RATIO,
  computeGridItemWidth,
  getFontSize,
  getGridColumns,
  getIconSize,
  getRadius,
  getSpacing,
  hp,
  isSmallPhone,
  isTablet,
  moderateScale,
  scale,
  verticalScale,
  wp,
} from '@/utils/responsive';

export const useResponsiveLayout = () => {
  const { width, height } = useWindowDimensions();

  return useMemo(() => {
    const gridColumns = getGridColumns(width);
    const spacing = getSpacing(width);
    const fontSize = getFontSize(width);
    const radius = getRadius(width);
    const icon = getIconSize(width);
    const gridPadding = spacing.lg;
    const gridGap = spacing.md;
    const carouselGap = spacing.md;

    const gridItemWidth = computeGridItemWidth(width, gridColumns, gridPadding, gridGap);
    const gridItemHeight = gridItemWidth / CARD_ASPECT_RATIO;

    const carouselItemWidth = wp(38, width);
    const carouselItemHeight = carouselItemWidth / CARD_ASPECT_RATIO;

    const heroHeight = Math.min(hp(58, height), verticalScale(520, height));
    const detailHeaderHeight = Math.min(hp(42, height), verticalScale(360, height));

    const s = (size: number) => scale(size, width);
    const ms = (size: number, factor?: number) => moderateScale(size, width, factor);
    const widthPercent = (percent: number) => wp(percent, width);
    const heightPercent = (percent: number) => hp(percent, height);

    return {
      screenWidth: width,
      screenHeight: height,
      isTablet: isTablet(width),
      isSmallPhone: isSmallPhone(width),
      isIOS: Platform.OS === 'ios',
      isAndroid: Platform.OS === 'android',

      spacing,
      fontSize,
      radius,
      icon,

      gridColumns,
      gridPadding,
      gridGap,
      gridItemWidth,
      gridItemHeight,
      gridItemAspectRatio: CARD_ASPECT_RATIO,

      carouselItemWidth,
      carouselItemHeight,
      carouselGap,

      heroHeight,
      detailHeaderHeight,

      scale: s,
      ms,
      wp: widthPercent,
      hp: heightPercent,
    };
  }, [width, height]);
};

export type ResponsiveLayout = ReturnType<typeof useResponsiveLayout>;
