import React, { useCallback } from 'react';
import { View, Text, Alert } from 'react-native';
import { DrawerContentScrollView, type DrawerContentComponentProps } from '@react-navigation/drawer';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ProfileHeader, ProfileMenuItemRow } from '@/components/profile';
import { ErrorState } from '@/components/common';
import { useProfile } from '@/hooks';
import { useRootNavigation } from '@/hooks/useRootNavigation';
import { useAppTheme } from '@/theme';
import { MENU_ROUTES, type SettingsRoute } from '@/constants/menuRoutes';
import { STRINGS } from '@/constants';
import type { ProfileMenuItem } from '@/types';

export const AppDrawerContent: React.FC<DrawerContentComponentProps> = (props) => {
  const insets = useSafeAreaInsets();
  const { theme } = useAppTheme();
  const { profile, menu, refresh } = useProfile();
  const rootNavigation = useRootNavigation();

  const handleMenuPress = useCallback(
    (item: ProfileMenuItem) => {
      props.navigation.closeDrawer();

      if (item.id === 'logout') {
        Alert.alert('Log Out', 'Are you sure you want to log out?', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Log Out', style: 'destructive' },
        ]);
        return;
      }

      const route = MENU_ROUTES[item.id as keyof typeof MENU_ROUTES] as SettingsRoute | undefined;
      if (route) {
        rootNavigation.navigate(route);
      }
    },
    [props.navigation, rootNavigation]
  );

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={{
        flexGrow: 1,
        paddingBottom: insets.bottom + 16,
        backgroundColor: theme.colors.background,
      }}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ paddingTop: insets.top + 8 }}>
        <Text
          style={{
            fontSize: 13,
            fontWeight: '600',
            letterSpacing: 1,
            textTransform: 'uppercase',
            color: theme.colors.textSecondary,
            paddingHorizontal: 20,
            marginBottom: 8,
          }}
        >
          {STRINGS.profile.title}
        </Text>

        {profile.status === 'error' ? (
          <ErrorState message={profile.error ?? undefined} onRetry={refresh} />
        ) : profile.data ? (
          <ProfileHeader profile={profile.data} />
        ) : null}

        {menu.data?.map((section, sectionIndex) => (
          <Animated.View
            key={section.id}
            entering={FadeInDown.delay(sectionIndex * 60).duration(350)}
            style={{ marginBottom: 16 }}
          >
            <Text
              style={{
                fontSize: 11,
                fontWeight: '600',
                letterSpacing: 1,
                textTransform: 'uppercase',
                color: theme.colors.textSecondary,
                paddingHorizontal: 20,
                marginBottom: 8,
              }}
            >
              {section.title}
            </Text>
            <View
              style={{
                marginHorizontal: 16,
                borderRadius: 16,
                overflow: 'hidden',
                backgroundColor: theme.colors.card,
                borderWidth: 1,
                borderColor: theme.colors.border,
              }}
            >
              {section.items.map((item) => (
                <ProfileMenuItemRow key={item.id} item={item} onPress={handleMenuPress} />
              ))}
            </View>
          </Animated.View>
        ))}

        <Text
          style={{
            textAlign: 'center',
            fontSize: 11,
            color: theme.colors.textSecondary,
            paddingVertical: 16,
          }}
        >
          {STRINGS.profile.version} 1.0.0
        </Text>
      </View>
    </DrawerContentScrollView>
  );
};
