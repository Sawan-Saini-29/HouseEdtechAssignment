import React from 'react';
import { View, Text, Switch } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme';
import { STRINGS } from '@/constants';
import type { ThemeMode } from '@/types';

interface ThemeToggleProps {
  themeMode: ThemeMode;
  isDark: boolean;
  onToggle: () => void;
  onSetMode: (mode: ThemeMode) => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = React.memo(
  ({ isDark, onToggle }) => {
    const { theme } = useAppTheme();

    return (
      <View
        className="flex-row items-center py-4 px-4 rounded-xl mx-4 mb-4"
        style={{ backgroundColor: theme.colors.card }}
      >
        <MaterialCommunityIcons
          name={isDark ? 'weather-night' : 'white-balance-sunny'}
          size={22}
          color={theme.colors.primary}
        />
        <View className="flex-1 ml-4">
          <Text className="text-base font-medium" style={{ color: theme.colors.text }}>
            {isDark ? STRINGS.profile.darkMode : STRINGS.profile.lightMode}
          </Text>
          <Text className="text-xs mt-0.5" style={{ color: theme.colors.textSecondary }}>
            {STRINGS.profile.appearance}
          </Text>
        </View>
        <Switch
          value={isDark}
          onValueChange={onToggle}
          trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
          thumbColor="#FFFFFF"
        />
      </View>
    );
  }
);

ThemeToggle.displayName = 'ThemeToggle';
