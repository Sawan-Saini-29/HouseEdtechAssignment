import React from 'react';
import { View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme';
import { STRINGS } from '@/constants';

interface EmptyStateProps {
  title?: string;
  message?: string;
  icon?: keyof typeof MaterialCommunityIcons.glyphMap;
}

export const EmptyState: React.FC<EmptyStateProps> = React.memo(
  ({ title, message, icon = 'movie-open-outline' }) => {
    const { theme } = useAppTheme();

    return (
      <View className="flex-1 items-center justify-center px-8 py-12">
        <MaterialCommunityIcons
          name={icon}
          size={56}
          color={theme.colors.textSecondary}
        />
        <Text
          className="text-lg font-bold mt-4 text-center"
          style={{ color: theme.colors.text }}
        >
          {title ?? STRINGS.common.emptyTitle}
        </Text>
        <Text
          className="text-sm mt-2 text-center leading-5"
          style={{ color: theme.colors.textSecondary }}
        >
          {message ?? STRINGS.common.emptyMessage}
        </Text>
      </View>
    );
  }
);

EmptyState.displayName = 'EmptyState';
