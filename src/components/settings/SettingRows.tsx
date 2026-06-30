import React, { useCallback } from 'react';
import { View, Text, Switch, Pressable } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';

interface SettingToggleRowProps {
  label: string;
  description?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}

export const SettingToggleRow: React.FC<SettingToggleRowProps> = React.memo(
  ({ label, description, value, onValueChange }) => {
    const { theme } = useAppTheme();
    const layout = useResponsiveLayout();

    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: layout.spacing.md,
          paddingHorizontal: layout.spacing.lg,
        }}
      >
        <View style={{ flex: 1, marginRight: layout.spacing.md }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: layout.fontSize.md,
              fontWeight: '500',
            }}
          >
            {label}
          </Text>
          {description && (
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: layout.fontSize.sm,
                marginTop: layout.spacing.xs,
              }}
            >
              {description}
            </Text>
          )}
        </View>
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
          thumbColor="#FFFFFF"
        />
      </View>
    );
  }
);

SettingToggleRow.displayName = 'SettingToggleRow';

interface SettingOptionRowProps {
  label: string;
  subtitle?: string;
  selected?: boolean;
  onPress: () => void;
  icon?: keyof typeof MaterialCommunityIcons.glyphMap;
}

export const SettingOptionRow: React.FC<SettingOptionRowProps> = React.memo(
  ({ label, subtitle, selected, onPress, icon }) => {
    const { theme } = useAppTheme();
    const layout = useResponsiveLayout();

    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => ({
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: layout.spacing.md,
          paddingHorizontal: layout.spacing.lg,
          backgroundColor: pressed ? theme.colors.card : 'transparent',
        })}
      >
        {icon && (
          <MaterialCommunityIcons
            name={icon}
            size={layout.icon.md}
            color={theme.colors.textSecondary}
            style={{ marginRight: layout.spacing.md }}
          />
        )}
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: layout.fontSize.md,
              fontWeight: selected ? '600' : '400',
            }}
          >
            {label}
          </Text>
          {subtitle && (
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: layout.fontSize.sm,
                marginTop: layout.spacing.xs,
              }}
            >
              {subtitle}
            </Text>
          )}
        </View>
        {selected && (
          <MaterialCommunityIcons
            name="check-circle"
            size={layout.icon.md}
            color={theme.colors.primary}
          />
        )}
      </Pressable>
    );
  }
);

SettingOptionRow.displayName = 'SettingOptionRow';
