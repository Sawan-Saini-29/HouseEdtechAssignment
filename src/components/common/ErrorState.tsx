import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme';
import { STRINGS } from '@/constants';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = React.memo(
  ({ message, onRetry }) => {
    const { theme } = useAppTheme();

    return (
      <View className="flex-1 items-center justify-center px-8 py-12">
        <MaterialCommunityIcons
          name="wifi-off"
          size={56}
          color={theme.colors.textSecondary}
        />
        <Text
          className="text-lg font-bold mt-4 text-center"
          style={{ color: theme.colors.text }}
        >
          {STRINGS.common.errorTitle}
        </Text>
        <Text
          className="text-sm mt-2 text-center leading-5"
          style={{ color: theme.colors.textSecondary }}
        >
          {message ?? STRINGS.common.errorMessage}
        </Text>
        {onRetry && (
          <Pressable
            onPress={onRetry}
            className="mt-6 px-8 py-3 rounded-md"
            style={{ backgroundColor: theme.colors.primary }}
          >
            <Text className="text-white font-semibold text-sm">
              {STRINGS.common.retry}
            </Text>
          </Pressable>
        )}
      </View>
    );
  }
);

ErrorState.displayName = 'ErrorState';
