import React, { useCallback } from 'react';
import { View, Text, Pressable } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme';
import type { ProfileMenuItem } from '@/types';

interface ProfileMenuItemRowProps {
  item: ProfileMenuItem;
  onPress: (item: ProfileMenuItem) => void;
}

export const ProfileMenuItemRow: React.FC<ProfileMenuItemRowProps> = React.memo(
  ({ item, onPress }) => {
    const { theme } = useAppTheme();

    const handlePress = useCallback(() => onPress(item), [onPress, item]);

    return (
      <Pressable
        onPress={handlePress}
        className="flex-row items-center py-4 px-4"
        style={({ pressed }) => ({
          backgroundColor: pressed ? theme.colors.card : 'transparent',
        })}
      >
        <MaterialCommunityIcons
          name={item.icon as keyof typeof MaterialCommunityIcons.glyphMap}
          size={22}
          color={item.destructive ? theme.colors.error : theme.colors.textSecondary}
        />
        <Text
          className="flex-1 text-base ml-4"
          style={{ color: item.destructive ? theme.colors.error : theme.colors.text }}
        >
          {item.label}
        </Text>
        {item.badge && (
          <View
            className="px-2 py-0.5 rounded mr-2"
            style={{ backgroundColor: theme.colors.primary }}
          >
            <Text className="text-white text-xs font-medium">{item.badge}</Text>
          </View>
        )}
        <MaterialCommunityIcons
          name="chevron-right"
          size={20}
          color={theme.colors.textSecondary}
        />
      </Pressable>
    );
  }
);

ProfileMenuItemRow.displayName = 'ProfileMenuItemRow';
