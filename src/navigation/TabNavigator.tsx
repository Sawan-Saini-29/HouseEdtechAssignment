import React, { useMemo } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen, SearchScreen, SportsScreen } from '@/screens';
import { ModernTabBar } from '@/components/navigation';
import { STRINGS } from '@/constants';
import type { TabParamList } from '@/types';

const Tab = createBottomTabNavigator<TabParamList>();

const TAB_BAR_HEIGHT = 108;

export const TabNavigator: React.FC = () => {
  const screenOptions = useMemo(
    () => ({
      headerShown: false,
      tabBarShowLabel: false,
      tabBarStyle: {
        position: 'absolute' as const,
        backgroundColor: 'transparent',
        borderTopWidth: 0,
        elevation: 0,
        height: TAB_BAR_HEIGHT,
      },
    }),
    []
  );

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={screenOptions}
      tabBar={(props) => <ModernTabBar {...props} />}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: STRINGS.tabs.home,
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarLabel: STRINGS.tabs.search,
        }}
      />
      <Tab.Screen
        name="Sports"
        component={SportsScreen}
        options={{
          tabBarLabel: STRINGS.tabs.sports,
        }}
      />
    </Tab.Navigator>
  );
};
