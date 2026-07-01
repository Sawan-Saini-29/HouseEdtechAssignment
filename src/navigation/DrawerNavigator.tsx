import React, { useMemo } from 'react';
import { Dimensions } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { TabNavigator } from './TabNavigator';
import { AppDrawerContent } from '@/components/navigation';
import { useAppTheme } from '@/theme';
import type { DrawerParamList } from '@/types';

const Drawer = createDrawerNavigator<DrawerParamList>();

const DRAWER_WIDTH = Math.min(Dimensions.get('window').width * 0.82, 340);

export const DrawerNavigator: React.FC = () => {
  const { theme } = useAppTheme();

  const screenOptions = useMemo(
    () => ({
      headerShown: false,
      drawerType: 'front' as const,
      drawerStyle: {
        width: DRAWER_WIDTH,
        backgroundColor: theme.colors.background,
      },
      overlayColor: 'rgba(0,0,0,0.55)',
      swipeEnabled: true,
      swipeEdgeWidth: 48,
    }),
    [theme.colors.background]
  );

  return (
    <Drawer.Navigator
      drawerContent={(props) => <AppDrawerContent {...props} />}
      screenOptions={screenOptions}
    >
      <Drawer.Screen name="MainTabs" component={TabNavigator} />
    </Drawer.Navigator>
  );
};
