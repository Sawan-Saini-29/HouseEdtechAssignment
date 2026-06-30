import type { UserProfile, ProfileMenuSection } from '@/types';

export const MOCK_PROFILE: UserProfile = {
  id: 'user-1',
  name: 'Rahul Sharma',
  email: 'rahul.sharma@email.com',
  avatarUrl: 'https://picsum.photos/seed/avatar1/200/200',
  subscription: {
    name: 'Super Plan',
    tier: 'super',
    expiresAt: 'December 31, 2026',
    isActive: true,
  },
  watchlistCount: 24,
  continueWatchingCount: 5,
};

export const MOCK_PROFILE_MENU: ProfileMenuSection[] = [
  {
    id: 'account',
    title: 'Account',
    items: [
      { id: 'edit', label: 'Edit Profile', icon: 'account-edit' },
      { id: 'subscription', label: 'Manage Subscription', icon: 'crown', badge: 'Super' },
      { id: 'watchlist', label: 'My Watchlist', icon: 'bookmark-outline', badge: '24' },
    ],
  },
  {
    id: 'preferences',
    title: 'Preferences',
    items: [
      { id: 'appearance', label: 'Appearance', icon: 'theme-light-dark' },
      { id: 'notifications', label: 'Notifications', icon: 'bell-outline' },
      { id: 'downloads', label: 'Downloads', icon: 'download' },
      { id: 'language', label: 'Popular Languages', icon: 'translate' },
    ],
  },
  {
    id: 'support',
    title: 'Support',
    items: [
      { id: 'help', label: 'Help & Support', icon: 'help-circle-outline' },
      { id: 'privacy', label: 'Privacy Policy', icon: 'shield-outline' },
      { id: 'logout', label: 'Log Out', icon: 'logout', destructive: true },
    ],
  },
];
