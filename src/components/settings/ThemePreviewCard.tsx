import React, { useCallback } from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { DARK_COLORS, LIGHT_COLORS } from '@/constants';
import { useAppTheme } from '@/theme';
import type { ThemeMode } from '@/types';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ThemePreviewCardProps {
  mode: ThemeMode;
  label: string;
  description: string;
  selected: boolean;
  onPress: (mode: ThemeMode) => void;
}

const MiniPreview: React.FC<{ mode: ThemeMode }> = ({ mode }) => {
  const light = LIGHT_COLORS;
  const dark = DARK_COLORS;

  const renderPhoneUi = (bg: string, surface: string, text: string, muted: string, accent: string) => (
    <View style={{ flex: 1, backgroundColor: bg, padding: 8 }}>
      <View
        style={{
          height: 6,
          width: '40%',
          borderRadius: 3,
          backgroundColor: text,
          opacity: 0.85,
          marginBottom: 8,
        }}
      />
      <View
        style={{
          height: 36,
          borderRadius: 6,
          backgroundColor: accent,
          marginBottom: 8,
          opacity: 0.9,
        }}
      />
      <View style={{ flexDirection: 'row', gap: 6, marginBottom: 6 }}>
        {[0.7, 0.55, 0.65].map((flex, i) => (
          <View
            key={i}
            style={{
              flex,
              height: 28,
              borderRadius: 4,
              backgroundColor: surface,
              borderWidth: 1,
              borderColor: muted,
            }}
          />
        ))}
      </View>
      <View style={{ height: 5, width: '55%', borderRadius: 3, backgroundColor: muted, marginBottom: 4 }} />
      <View style={{ height: 5, width: '70%', borderRadius: 3, backgroundColor: muted }} />
    </View>
  );

  if (mode === 'light') {
    return renderPhoneUi(light.background, light.card, light.text, light.border, light.primary);
  }

  if (mode === 'dark') {
    return renderPhoneUi(dark.background, dark.card, dark.text, dark.border, dark.primary);
  }

  return (
    <View style={{ flex: 1, flexDirection: 'row' }}>
      <View style={{ flex: 1, overflow: 'hidden' }}>
        {renderPhoneUi(light.background, light.card, light.text, light.border, light.primary)}
      </View>
      <View style={{ flex: 1, overflow: 'hidden' }}>
        {renderPhoneUi(dark.background, dark.card, dark.text, dark.border, dark.primary)}
      </View>
      <View
        style={{
          position: 'absolute',
          alignSelf: 'center',
          left: '50%',
          marginLeft: -14,
          width: 28,
          height: 28,
          borderRadius: 14,
          backgroundColor: 'rgba(0,0,0,0.55)',
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 2,
          borderColor: '#FFF',
        }}
      >
        <MaterialCommunityIcons name="theme-light-dark" size={14} color="#FFF" />
      </View>
    </View>
  );
};

const MODE_ICONS: Record<ThemeMode, keyof typeof MaterialCommunityIcons.glyphMap> = {
  light: 'white-balance-sunny',
  dark: 'weather-night',
  system: 'cellphone-cog',
};

export const ThemePreviewCard: React.FC<ThemePreviewCardProps> = React.memo(
  ({ mode, label, description, selected, onPress }) => {
    const { theme } = useAppTheme();
    const layout = useResponsiveLayout();
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const handlePressIn = useCallback(() => {
      scale.value = withSpring(0.97, { damping: 15, stiffness: 300 });
    }, [scale]);

    const handlePressOut = useCallback(() => {
      scale.value = withSpring(1, { damping: 15, stiffness: 300 });
    }, [scale]);

    const handlePress = useCallback(() => onPress(mode), [onPress, mode]);

    return (
      <AnimatedPressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          {
            borderRadius: layout.radius.xl,
            overflow: 'hidden',
            marginBottom: layout.spacing.md,
            borderWidth: selected ? 2 : 1,
            borderColor: selected ? theme.colors.primary : theme.colors.border,
            backgroundColor: theme.colors.card,
            ...Platform.select({
              ios: selected
                ? {
                    shadowColor: theme.colors.primary,
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.25,
                    shadowRadius: 12,
                  }
                : {
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.06,
                    shadowRadius: 8,
                  },
              android: { elevation: selected ? 6 : 2 },
              default: {},
            }),
          },
          animatedStyle,
        ]}
      >
        <View
          style={{
            height: layout.scale(120),
            margin: layout.spacing.sm,
            borderRadius: layout.radius.lg,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: theme.colors.border,
          }}
        >
          <MiniPreview mode={mode} />
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: layout.spacing.lg,
            paddingBottom: layout.spacing.lg,
          }}
        >
          <View
            style={{
              width: layout.scale(40),
              height: layout.scale(40),
              borderRadius: layout.radius.md,
              backgroundColor: selected ? `${theme.colors.primary}22` : theme.colors.surface,
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: layout.spacing.md,
            }}
          >
            <MaterialCommunityIcons
              name={MODE_ICONS[mode]}
              size={layout.icon.md}
              color={selected ? theme.colors.primary : theme.colors.textSecondary}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text
              style={{
                color: theme.colors.text,
                fontSize: layout.fontSize.md,
                fontWeight: '700',
              }}
            >
              {label}
            </Text>
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: layout.fontSize.sm,
                marginTop: 2,
              }}
            >
              {description}
            </Text>
          </View>

          <View
            style={{
              width: layout.scale(24),
              height: layout.scale(24),
              borderRadius: layout.radius.full,
              borderWidth: selected ? 0 : 2,
              borderColor: theme.colors.border,
              backgroundColor: selected ? theme.colors.primary : 'transparent',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {selected && (
              <MaterialCommunityIcons name="check" size={14} color="#FFFFFF" />
            )}
          </View>
        </View>
      </AnimatedPressable>
    );
  }
);

ThemePreviewCard.displayName = 'ThemePreviewCard';

interface CurrentThemeBannerProps {
  themeMode: ThemeMode;
  isDark: boolean;
}

export const CurrentThemeBanner: React.FC<CurrentThemeBannerProps> = React.memo(
  ({ themeMode, isDark }) => {
    const { theme } = useAppTheme();
    const layout = useResponsiveLayout();

    const label =
      themeMode === 'system'
        ? 'Following system'
        : isDark
          ? 'Dark mode active'
          : 'Light mode active';

    const gradient = isDark
      ? (['#1A1D29', '#0F1014', '#1F80E0'] as const)
      : (['#1F80E0', '#1976D2', '#1565C0'] as const);

    const iconName = isDark ? 'weather-night' : 'white-balance-sunny';

    return (
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          marginHorizontal: layout.spacing.lg,
          marginBottom: layout.spacing.xl,
          borderRadius: layout.radius.xl,
          padding: layout.spacing.lg,
          borderWidth: 1,
          borderColor: isDark ? theme.colors.border : 'rgba(255,255,255,0.2)',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View
            style={{
              width: layout.scale(48),
              height: layout.scale(48),
              borderRadius: layout.radius.lg,
              backgroundColor: 'rgba(255,255,255,0.2)',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: layout.spacing.md,
            }}
          >
            <MaterialCommunityIcons
              name={iconName}
              size={layout.icon.lg}
              color="#FFFFFF"
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ color: '#FFFFFF', fontSize: layout.fontSize.lg, fontWeight: '700' }}>
              {label}
            </Text>
            <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: layout.fontSize.sm, marginTop: 2 }}>
              Changes apply instantly across the app
            </Text>
          </View>
        </View>
      </LinearGradient>
    );
  }
);

CurrentThemeBanner.displayName = 'CurrentThemeBanner';
