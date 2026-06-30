import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import type { ThemeMode } from '@/types';

const THEME_MODES: ThemeMode[] = ['light', 'dark', 'system'];

const isThemeMode = (value: string): value is ThemeMode =>
  THEME_MODES.includes(value as ThemeMode);

export const getStoredThemeMode = async (): Promise<ThemeMode | null> => {
  try {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.THEME_MODE);
    return value && isThemeMode(value) ? value : null;
  } catch {
    return null;
  }
};

export const setStoredThemeMode = async (mode: ThemeMode): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.THEME_MODE, mode);
  } catch {
    // Ignore write failures in demo app
  }
};

export const getStoredLanguageCode = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE_CODE);
  } catch {
    return null;
  }
};

export const setStoredLanguageCode = async (code: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE_CODE, code);
  } catch {
    // Ignore write failures in demo app
  }
};
