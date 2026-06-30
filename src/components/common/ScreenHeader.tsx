import React from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '@/theme';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { platformSelect } from '@/utils/responsive';

interface ScreenHeaderProps {
  title: string;
  onBack: () => void;
  rightAction?: React.ReactNode;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = React.memo(
  ({ title, onBack, rightAction }) => {
    const { theme } = useAppTheme();
    const insets = useSafeAreaInsets();
    const layout = useResponsiveLayout();

    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: layout.spacing.lg,
          paddingBottom: layout.spacing.md,
          paddingTop: insets.top + layout.spacing.sm,
          backgroundColor: theme.colors.background,
          borderBottomWidth: platformSelect({ ios: 0.5, android: 1, default: 1 }),
          borderBottomColor: theme.colors.border,
        }}
      >
        <Pressable
          onPress={onBack}
          hitSlop={layout.spacing.md}
          style={{
            width: layout.scale(40),
            height: layout.scale(40),
            borderRadius: layout.radius.full,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: theme.colors.card,
            marginRight: layout.spacing.sm,
          }}
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={layout.icon.md}
            color={theme.colors.text}
          />
        </Pressable>
        <Text
          style={{
            flex: 1,
            color: theme.colors.text,
            fontSize: layout.fontSize.lg,
            fontWeight: '700',
          }}
          numberOfLines={1}
        >
          {title}
        </Text>
        {rightAction}
      </View>
    );
  }
);

ScreenHeader.displayName = 'ScreenHeader';
