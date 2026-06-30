import { MD3DarkTheme, MD3LightTheme, configureFonts } from 'react-native-paper';
import type { AppTheme } from '@/types';

const fontConfig = {
  fontFamily: 'System',
};

export const createPaperTheme = (appTheme: AppTheme) => {
  const base = appTheme.mode === 'dark' ? MD3DarkTheme : MD3LightTheme;

  return {
    ...base,
    colors: {
      ...base.colors,
      primary: appTheme.colors.primary,
      background: appTheme.colors.background,
      surface: appTheme.colors.surface,
      error: appTheme.colors.error,
      onBackground: appTheme.colors.text,
      onSurface: appTheme.colors.text,
      outline: appTheme.colors.border,
    },
    fonts: configureFonts({ config: fontConfig }),
  };
};
