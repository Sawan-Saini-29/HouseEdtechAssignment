import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '@/theme';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useOpenDrawer } from '@/hooks/useOpenDrawer';

interface TabScreenHeaderProps {
  title: string;
  subtitle?: string;
  transparent?: boolean;
  rightAction?: React.ReactNode;
}

export const TabScreenHeader: React.FC<TabScreenHeaderProps> = React.memo(
  ({ title, subtitle, transparent = false, rightAction }) => {
    const { theme } = useAppTheme();
    const insets = useSafeAreaInsets();
    const layout = useResponsiveLayout();
    const openDrawer = useOpenDrawer();

    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingTop: insets.top + layout.spacing.sm,
          paddingBottom: layout.spacing.md,
          paddingHorizontal: layout.spacing.lg,
          backgroundColor: transparent ? 'transparent' : theme.colors.background,
        }}
      >
        <Pressable
          onPress={openDrawer}
          hitSlop={layout.spacing.sm}
          style={({ pressed }) => ({
            width: layout.scale(42),
            height: layout.scale(42),
            borderRadius: layout.radius.full,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: pressed ? theme.colors.card : theme.colors.surface,
            borderWidth: 1,
            borderColor: theme.colors.border,
            marginRight: layout.spacing.md,
          })}
        >
          <MaterialCommunityIcons name="menu" size={layout.icon.md} color={theme.colors.text} />
        </Pressable>

        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: layout.fontSize.xl,
              fontWeight: '700',
              marginLeft:5
            }}
            numberOfLines={1}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: layout.fontSize.xs,
                marginTop: 2,
                marginLeft:5
              }}
              numberOfLines={1}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>

        {rightAction}
      </View>
    );
  }
);

TabScreenHeader.displayName = 'TabScreenHeader';
