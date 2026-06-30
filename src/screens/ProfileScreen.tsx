import React, { useCallback } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInDown } from 'react-native-reanimated';
import {
  ProfileHeader,
  ProfileMenuItemRow,
} from '@/components/profile';
import { ErrorState, HomeSkeleton } from '@/components/common';
import { useProfile } from '@/hooks';
import { useAppTheme } from '@/theme';
import { STRINGS } from '@/constants';
import type { ProfileMenuItem, RootStackParamList } from '@/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const MENU_ROUTES = {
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

type SettingsRoute = (typeof MENU_ROUTES)[keyof typeof MENU_ROUTES];

export const ProfileScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useAppTheme();
  const { profile, menu, refresh } = useProfile();

  const handleMenuPress = useCallback(
    (item: ProfileMenuItem) => {
      if (item.id === 'logout') {
        Alert.alert('Log Out', 'Are you sure you want to log out?', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Log Out', style: 'destructive' },
        ]);
        return;
      }

      const route = MENU_ROUTES[item.id as keyof typeof MENU_ROUTES] as SettingsRoute | undefined;
      if (route) {
        navigation.navigate(route);
      }
    },
    [navigation]
  );

  if (profile.status === 'loading' || menu.status === 'loading') {
    return (
      <View className="flex-1" style={{ backgroundColor: theme.colors.background }}>
        <HomeSkeleton />
      </View>
    );
  }

  if (profile.status === 'error') {
    return (
      <View className="flex-1" style={{ backgroundColor: theme.colors.background }}>
        <ErrorState message={profile.error ?? undefined} onRetry={refresh} />
      </View>
    );
  }

  return (
    <View
      className="flex-1"
      style={{ backgroundColor: theme.colors.background, paddingTop: insets.top }}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text
          className="text-xl font-bold px-4 py-3"
          style={{ color: theme.colors.text }}
        >
          {STRINGS.profile.title}
        </Text>

        {profile.data && <ProfileHeader profile={profile.data} />}

        {menu.data?.map((section, sectionIndex) => (
          <Animated.View
            key={section.id}
            entering={FadeInDown.delay(sectionIndex * 80).duration(400)}
            className="mb-4"
          >
            <Text
              className="text-xs font-semibold uppercase tracking-wider px-4 mb-2"
              style={{ color: theme.colors.textSecondary }}
            >
              {section.title}
            </Text>
            <View
              className="mx-4 rounded-xl overflow-hidden"
              style={{ backgroundColor: theme.colors.card }}
            >
              {section.items.map((item) => (
                <ProfileMenuItemRow
                  key={item.id}
                  item={item}
                  onPress={handleMenuPress}
                />
              ))}
            </View>
          </Animated.View>
        ))}

        <Text
          className="text-center text-xs py-6"
          style={{ color: theme.colors.textSecondary }}
        >
          {STRINGS.profile.version} 1.0.0
        </Text>
      </ScrollView>
    </View>
  );
};
