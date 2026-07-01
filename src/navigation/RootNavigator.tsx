import React, { useMemo } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DrawerNavigator } from './DrawerNavigator';
import { DetailScreen } from '@/screens';
import { CategoryScreen } from '@/screens/CategoryScreen';
import {
  EditProfileScreen,
  ManageSubscriptionScreen,
  WatchlistScreen,
  AppearanceScreen,
  NotificationsScreen,
  DownloadsScreen,
  AppLanguageScreen,
  HelpSupportScreen,
  PrivacyPolicyScreen,
} from '@/screens/settings';
import { useAppTheme } from '@/theme';
import type { RootStackParamList } from '@/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const { theme } = useAppTheme();

  const screenOptions = useMemo(
    () => ({
      headerShown: false,
      contentStyle: { backgroundColor: theme.colors.background },
      animation: 'slide_from_right' as const,
    }),
    [theme.colors.background]
  );

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name="MainTabs" component={DrawerNavigator} />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{
          animation: 'fade_from_bottom',
          presentation: 'card',
        }}
      />
      <Stack.Screen name="CategoryListing" component={CategoryScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="ManageSubscription" component={ManageSubscriptionScreen} />
      <Stack.Screen name="Watchlist" component={WatchlistScreen} />
      <Stack.Screen name="Appearance" component={AppearanceScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Downloads" component={DownloadsScreen} />
      <Stack.Screen name="AppLanguage" component={AppLanguageScreen} />
      <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
    </Stack.Navigator>
  );
};
