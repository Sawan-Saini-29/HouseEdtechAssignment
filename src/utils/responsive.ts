import { Dimensions, PixelRatio, Platform } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

/** Design reference — iPhone 11 / X width */
export const BASE_WIDTH = 375;
export const BASE_HEIGHT = 812;

export const scale = (size: number, width = SCREEN_WIDTH): number =>
  PixelRatio.roundToNearestPixel((width / BASE_WIDTH) * size);

export const verticalScale = (size: number, height = SCREEN_HEIGHT): number =>
  PixelRatio.roundToNearestPixel((height / BASE_HEIGHT) * size);

/** Balanced scale — avoids extreme sizing on tablets */
export const moderateScale = (
  size: number,
  width = SCREEN_WIDTH,
  factor = 0.45
): number => PixelRatio.roundToNearestPixel(size + (scale(size, width) - size) * factor);

export const wp = (percent: number, width = SCREEN_WIDTH): number =>
  PixelRatio.roundToNearestPixel((width * percent) / 100);

export const hp = (percent: number, height = SCREEN_HEIGHT): number =>
  PixelRatio.roundToNearestPixel((height * percent) / 100);

export const getGridColumns = (width: number): number => {
  if (width >= 1024) return 5;
  if (width >= 768) return 4;
  if (width >= 600) return 3;
  return 2;
};

export const isTablet = (width: number): boolean => width >= 600;

export const isSmallPhone = (width: number): boolean => width < 360;

export const platformSelect = <T>(options: { ios: T; android: T; default?: T }): T =>
  Platform.select(options) ?? options.default ?? options.android;

export const getSpacing = (width: number) => ({
  xs: scale(4, width),
  sm: scale(8, width),
  md: scale(12, width),
  lg: scale(16, width),
  xl: scale(24, width),
  xxl: scale(32, width),
});

export const getFontSize = (width: number) => ({
  xs: moderateScale(10, width),
  sm: moderateScale(12, width),
  md: moderateScale(14, width),
  lg: moderateScale(16, width),
  xl: moderateScale(20, width),
  xxl: moderateScale(24, width),
  hero: moderateScale(28, width),
});

export const getRadius = (width: number) => ({
  sm: scale(4, width),
  md: scale(8, width),
  lg: scale(12, width),
  xl: scale(16, width),
  full: 9999,
});

export const getIconSize = (width: number) => ({
  sm: moderateScale(16, width),
  md: moderateScale(22, width),
  lg: moderateScale(28, width),
});

export const CARD_ASPECT_RATIO = 2 / 2.9;

export const computeGridItemWidth = (
  width: number,
  columns: number,
  padding: number,
  gap: number
): number => (width - padding * 2 - gap * (columns - 1)) / columns;
