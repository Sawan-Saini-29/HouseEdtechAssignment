import type { RootStackParamList } from '@/types';

export const MENU_ROUTES = {
  edit: 'EditProfile',
  subscription: 'ManageSubscription',
  watchlist: 'Watchlist',
  appearance: 'Appearance',
  notifications: 'Notifications',
  downloads: 'Downloads',
  language: 'AppLanguage',
  help: 'HelpSupport',
  privacy: 'PrivacyPolicy',
} as const satisfies Record<string, keyof RootStackParamList>;

export type SettingsRoute = (typeof MENU_ROUTES)[keyof typeof MENU_ROUTES];
