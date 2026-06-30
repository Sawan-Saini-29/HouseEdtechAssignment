import React, { useCallback } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CurrentThemeBanner, ThemePreviewCard } from '@/components/settings';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppTheme } from '@/theme';
import { STRINGS } from '@/constants';
import type { ThemeMode } from '@/types';

const THEME_OPTIONS: {
  mode: ThemeMode;
  label: string;
  description: string;
}[] = [
  {
    mode: 'light',
    label: STRINGS.profile.lightMode,
    description: 'Bright and clean interface for daytime viewing',
  },
  {
    mode: 'dark',
    label: STRINGS.profile.darkMode,
    description: 'Easy on the eyes — perfect for night streaming',
  },
  {
    mode: 'system',
    label: STRINGS.profile.systemTheme,
    description: 'Automatically matches your device settings',
  },
];

export const AppearanceScreen: React.FC = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { theme, themeMode, isDark, setThemeMode } = useAppTheme();
  const layout = useResponsiveLayout();

  const handleBack = useCallback(() => navigation.goBack(), [navigation]);

  const handleSelect = useCallback(
    (mode: ThemeMode) => setThemeMode(mode),
    [setThemeMode]
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingTop: insets.top + layout.spacing.sm,
          paddingBottom: layout.spacing.md,
          paddingHorizontal: layout.spacing.lg,
        }}
      >
        <Pressable
          onPress={handleBack}
          hitSlop={layout.spacing.md}
          style={{
            width: layout.scale(40),
            height: layout.scale(40),
            borderRadius: layout.radius.full,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: theme.colors.card,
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
            textAlign: 'center',
            color: theme.colors.text,
            fontSize: layout.fontSize.xl,
            fontWeight: '700',
            marginRight: layout.scale(40),
          }}
        >
          {STRINGS.profile.appearance}
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: insets.bottom + layout.spacing.xl,
        }}
      >
        <CurrentThemeBanner themeMode={themeMode} isDark={isDark} />

        <View style={{ paddingHorizontal: layout.spacing.lg }}>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: layout.fontSize.md,
              fontWeight: '700',
              marginBottom: layout.spacing.xs,
            }}
          >
            Theme
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: layout.fontSize.sm,
              marginBottom: layout.spacing.lg,
              lineHeight: 20,
            }}
          >
            Choose how StreamFlix looks. Pick a style or let your device decide.
          </Text>

          {THEME_OPTIONS.map((option) => (
            <ThemePreviewCard
              key={option.mode}
              mode={option.mode}
              label={option.label}
              description={option.description}
              selected={themeMode === option.mode}
              onPress={handleSelect}
            />
          ))}
        </View>

        <View
          style={{
            marginHorizontal: layout.spacing.lg,
            marginTop: layout.spacing.sm,
            padding: layout.spacing.lg,
            borderRadius: layout.radius.lg,
            backgroundColor: theme.colors.card,
            borderWidth: 1,
            borderColor: theme.colors.border,
            flexDirection: 'row',
            alignItems: 'flex-start',
          }}
        >
          <MaterialCommunityIcons
            name="information-outline"
            size={layout.icon.md}
            color={theme.colors.primary}
            style={{ marginRight: layout.spacing.md, marginTop: 2 }}
          />
          <Text
            style={{
              flex: 1,
              color: theme.colors.textSecondary,
              fontSize: layout.fontSize.sm,
              lineHeight: 20,
            }}
          >
            Dark mode reduces eye strain in low light. System default switches automatically
            when your phone toggles light or dark mode.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};
