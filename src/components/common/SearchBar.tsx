import React, { useCallback } from 'react';
import { View, TextInput, Pressable, Platform } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppTheme } from '@/theme';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = React.memo(
  ({ value, onChangeText, placeholder = 'Search movies, shows, sports...', autoFocus }) => {
    const { theme, isDark } = useAppTheme();
    const layout = useResponsiveLayout();

    const handleClear = useCallback(() => onChangeText(''), [onChangeText]);

    return (
      <View
        style={{
          marginHorizontal: layout.spacing.lg,
          marginBottom: layout.spacing.lg,
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: layout.spacing.lg,
            height: layout.scale(52),
            borderRadius: layout.radius.full,
            backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
            borderWidth: 1,
            borderColor: value.length > 0 ? theme.colors.primary : theme.colors.border,
            ...Platform.select({
              ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: isDark ? 0.25 : 0.08,
                shadowRadius: 8,
              },
              android: { elevation: value.length > 0 ? 4 : 1 },
              default: {},
            }),
          }}
        >
          <MaterialCommunityIcons
            name="magnify"
            size={layout.icon.lg}
            color={value.length > 0 ? theme.colors.primary : theme.colors.textSecondary}
          />
          <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={theme.colors.textSecondary}
            autoFocus={autoFocus}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
            style={{
              flex: 1,
              marginLeft: layout.spacing.md,
              fontSize: layout.fontSize.md,
              color: theme.colors.text,
              paddingVertical: 0,
            }}
          />
          {value.length > 0 && (
            <Pressable
              onPress={handleClear}
              hitSlop={8}
              style={{
                width: layout.scale(28),
                height: layout.scale(28),
                borderRadius: layout.radius.full,
                backgroundColor: theme.colors.border,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MaterialCommunityIcons
                name="close"
                size={layout.icon.sm}
                color={theme.colors.textSecondary}
              />
            </Pressable>
          )}
        </View>
      </View>
    );
  }
);

SearchBar.displayName = 'SearchBar';
