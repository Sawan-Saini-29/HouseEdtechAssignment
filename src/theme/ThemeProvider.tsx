import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import { DARK_COLORS, LIGHT_COLORS } from '@/constants';
import {
  getStoredThemeMode,
  setStoredThemeMode,
} from '@/services/storage/preferencesStorage';
import type { AppTheme, ThemeMode } from '@/types';

interface ThemeContextValue {
  theme: AppTheme;
  themeMode: ThemeMode;
  isDark: boolean;
  isReady: boolean;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>('light');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    const hydrate = async () => {
      const storedMode = await getStoredThemeMode();
      if (mounted && storedMode) {
        setThemeModeState(storedMode);
      }
      if (mounted) {
        setIsReady(true);
      }
    };

    hydrate();

    return () => {
      mounted = false;
    };
  }, []);

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode);
    void setStoredThemeMode(mode);
  }, []);

  const resolvedMode = useMemo<'light' | 'dark'>(() => {
    if (themeMode === 'system') {
      return systemScheme === 'light' ? 'light' : 'dark';
    }
    return themeMode;
  }, [themeMode, systemScheme]);

  const theme = useMemo<AppTheme>(
    () => ({
      mode: resolvedMode,
      colors: resolvedMode === 'dark' ? DARK_COLORS : LIGHT_COLORS,
    }),
    [resolvedMode]
  );

  const toggleTheme = useCallback(() => {
    setThemeModeState((prev) => {
      const current =
        prev === 'system' ? (systemScheme === 'light' ? 'light' : 'dark') : prev;
      const next: ThemeMode = current === 'dark' ? 'light' : 'dark';
      void setStoredThemeMode(next);
      return next;
    });
  }, [systemScheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      themeMode,
      isDark: resolvedMode === 'dark',
      isReady,
      setThemeMode,
      toggleTheme,
    }),
    [theme, themeMode, resolvedMode, isReady, setThemeMode, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useAppTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within ThemeProvider');
  }
  return context;
};
