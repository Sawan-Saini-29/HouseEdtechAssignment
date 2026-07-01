import React, { useCallback, useEffect } from 'react';
import { View, Pressable, Text, Platform, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useAppTheme } from '@/theme';
import { GRADIENTS } from '@/constants';

const SPRING = { damping: 14, stiffness: 220, mass: 0.8 };

const CENTER_ROUTE = 'Home';

const SIDE_TABS: Record<string, { active: string; inactive: string }> = {
  Search: { active: 'magnify', inactive: 'magnify' },
  Sports: { active: 'soccer', inactive: 'soccer' },
};

const CENTER_TAB = {
  icon: 'home' as const,
  iconFocused: 'home' as const,
  gradient: ['#1F80E0', '#4A9FE8', '#6B4FD4'] as const,
  ringColor: 'rgba(31,128,224,0.55)',
  shadowColor: '#1F80E0',
};

interface SideTabProps {
  routeKey: string;
  routeName: string;
  label: string;
  isFocused: boolean;
  accessibilityLabel?: string;
  onPress: (routeKey: string, routeName: string, isFocused: boolean) => void;
}

const SideTab: React.FC<SideTabProps> = ({
  routeKey,
  routeName,
  label,
  isFocused,
  accessibilityLabel,
  onPress,
}) => {
  const scale = useSharedValue(isFocused ? 1 : 0.92);
  const icons = SIDE_TABS[routeName];

  useEffect(() => {
    scale.value = withSpring(isFocused ? 1 : 0.92, SPRING);
  }, [isFocused, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  if (!icons) return null;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={accessibilityLabel}
      onPress={() => onPress(routeKey, routeName, isFocused)}
      style={styles.sideTab}
    >
      <Animated.View style={[styles.sideTabInner, animatedStyle]}>
        <MaterialCommunityIcons
          name={
            (isFocused ? icons.active : icons.inactive) as keyof typeof MaterialCommunityIcons.glyphMap
          }
          size={24}
          color={isFocused ? '#FFFFFF' : 'rgba(255,255,255,0.62)'}
        />
        <Text
          style={[
            styles.sideLabel,
            {
              color: isFocused ? '#FFFFFF' : 'rgba(255,255,255,0.62)',
              fontWeight: isFocused ? '700' : '500',
            },
          ]}
        >
          {label}
        </Text>
        {isFocused ? (
          <LinearGradient
            colors={['#FFFFFF', 'rgba(255,255,255,0.35)']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.sideIndicator}
          />
        ) : (
          <View style={styles.indicatorPlaceholder} />
        )}
      </Animated.View>
    </Pressable>
  );
};

interface CenterTabProps {
  routeKey: string;
  routeName: string;
  label: string;
  isFocused: boolean;
  accessibilityLabel?: string;
  onPress: (routeKey: string, routeName: string, isFocused: boolean) => void;
}

const CenterTab: React.FC<CenterTabProps> = ({
  routeKey,
  routeName,
  label,
  isFocused,
  accessibilityLabel,
  onPress,
}) => {
  const lift = useSharedValue(0);
  const scale = useSharedValue(1);
  const ringScale = useSharedValue(1);
  const ringOpacity = useSharedValue(0.35);

  useEffect(() => {
    lift.value = withSpring(isFocused ? -6 : 0, SPRING);
    scale.value = withSpring(isFocused ? 1.1 : 1, SPRING);

    if (isFocused) {
      ringScale.value = withRepeat(
        withSequence(
          withTiming(1.35, { duration: 900, easing: Easing.out(Easing.ease) }),
          withTiming(1, { duration: 900, easing: Easing.in(Easing.ease) })
        ),
        -1,
        false
      );
      ringOpacity.value = withRepeat(
        withSequence(withTiming(0.55, { duration: 900 }), withTiming(0.15, { duration: 900 })),
        -1,
        false
      );
    } else {
      ringScale.value = withTiming(1, { duration: 200 });
      ringOpacity.value = withTiming(0.2, { duration: 200 });
    }
  }, [isFocused, lift, scale, ringScale, ringOpacity]);

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: lift.value }, { scale: scale.value }],
  }));

  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ scale: ringScale.value }],
    opacity: ringOpacity.value,
  }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.94, { ...SPRING, stiffness: 320 });
  }, [scale]);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(isFocused ? 1.1 : 1, SPRING);
  }, [isFocused, scale]);

  return (
    <View style={styles.centerSlot} pointerEvents="box-none">
      <Animated.View
        style={[styles.centerRing, { borderColor: CENTER_TAB.ringColor }, ringStyle]}
        pointerEvents="none"
      />
      <Pressable
        accessibilityRole="button"
        accessibilityState={isFocused ? { selected: true } : {}}
        accessibilityLabel={accessibilityLabel}
        onPress={() => onPress(routeKey, routeName, isFocused)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.centerPressable}
      >
        <Animated.View
          style={[
            styles.centerButtonWrap,
            Platform.OS === 'ios'
              ? {
                  shadowColor: CENTER_TAB.shadowColor,
                  shadowOffset: { width: 0, height: 8 },
                  shadowOpacity: 0.45,
                  shadowRadius: 14,
                }
              : { elevation: 14 },
            buttonStyle,
          ]}
        >
          <LinearGradient
            colors={[...CENTER_TAB.gradient]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.centerButton}
          >
            <View style={styles.centerGloss} />
            <MaterialCommunityIcons
              name={CENTER_TAB.icon}
              size={28}
              color="#FFFFFF"
            />
          </LinearGradient>
        </Animated.View>
      </Pressable>
      <Text
        style={[
          styles.centerLabel,
          {
            color: isFocused ? '#FFFFFF' : 'rgba(255,255,255,0.75)',
            fontWeight: isFocused ? '700' : '500',
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

export const ModernTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const { isDark } = useAppTheme();
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, 10);

  const barGradient = isDark ? GRADIENTS.tabBarDark : GRADIENTS.tabBarLight;
  const fadeGradient = isDark ? GRADIENTS.tabBarFadeDark : GRADIENTS.tabBarFadeLight;

  const handlePress = useCallback(
    (routeKey: string, routeName: string, isFocused: boolean) => {
      const event = navigation.emit({
        type: 'tabPress',
        target: routeKey,
        canPreventDefault: true,
      });

      if (!isFocused && !event.defaultPrevented) {
        navigation.navigate(routeName);
      }
    },
    [navigation]
  );

  const getRouteMeta = (routeName: string) => {
    const route = state.routes.find((r) => r.name === routeName);
    if (!route) return null;
    const { options } = descriptors[route.key];
    const label =
      typeof options.tabBarLabel === 'string'
        ? options.tabBarLabel
        : options.title ?? route.name;
    return { route, label, options };
  };

  const search = getRouteMeta('Search');
  const home = getRouteMeta(CENTER_ROUTE);
  const sports = getRouteMeta('Sports');

  const searchIndex = state.routes.findIndex((r) => r.name === 'Search');
  const homeIndex = state.routes.findIndex((r) => r.name === CENTER_ROUTE);
  const sportsIndex = state.routes.findIndex((r) => r.name === 'Sports');

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <LinearGradient
        colors={[...fadeGradient]}
        style={styles.fadeOverlay}
        pointerEvents="none"
      />

      <View
        style={[
          styles.shadowShell,
          {
            marginBottom: bottomInset,
            ...Platform.select({
              ios: {
                shadowColor: '#1F80E0',
                shadowOffset: { width: 0, height: 12 },
                shadowOpacity: isDark ? 0.4 : 0.25,
                shadowRadius: 22,
              },
              android: { elevation: 20 },
              default: {},
            }),
          },
        ]}
        pointerEvents="box-none"
      >
        <LinearGradient
          colors={[...barGradient]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.gradientBar}
        >
          <View style={styles.glossLine} />
          <View style={styles.notchCurve} />

          {search ? (
            <SideTab
              routeKey={search.route.key}
              routeName={search.route.name}
              label={search.label}
              isFocused={state.index === searchIndex}
              accessibilityLabel={search.options.tabBarAccessibilityLabel}
              onPress={handlePress}
            />
          ) : null}

          <View style={styles.centerSpacer} />

          {sports ? (
            <SideTab
              routeKey={sports.route.key}
              routeName={sports.route.name}
              label={sports.label}
              isFocused={state.index === sportsIndex}
              accessibilityLabel={sports.options.tabBarAccessibilityLabel}
              onPress={handlePress}
            />
          ) : null}
        </LinearGradient>

        {home ? (
          <CenterTab
            routeKey={home.route.key}
            routeName={home.route.name}
            label={home.label}
            isFocused={state.index === homeIndex}
            accessibilityLabel={home.options.tabBarAccessibilityLabel}
            onPress={handlePress}
          />
        ) : null}
      </View>
    </View>
  );
};

const CENTER_BTN = 60;

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  fadeOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 140,
  },
  shadowShell: {
    marginHorizontal: 16,
    position: 'relative',
  },
  gradientBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    borderRadius: 28,
    paddingTop: 12,
    paddingBottom: 10,
    paddingHorizontal: 10,
    overflow: 'visible',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    minHeight: 68,
  },
  glossLine: {
    position: 'absolute',
    top: 0,
    left: 28,
    right: 28,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.38)',
  },
  notchCurve: {
    position: 'absolute',
    top: -1,
    left: '50%',
    marginLeft: -38,
    width: 76,
    height: 38,
    borderTopLeftRadius: 38,
    borderTopRightRadius: 38,
    backgroundColor: 'rgba(0,0,0,0.12)',
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  sideTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  sideTabInner: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 2,
  },
  sideLabel: {
    fontSize: 11,
    marginTop: 4,
    letterSpacing: 0.2,
  },
  sideIndicator: {
    width: 16,
    height: 3,
    borderRadius: 2,
    marginTop: 5,
  },
  indicatorPlaceholder: {
    width: 16,
    height: 3,
    marginTop: 5,
  },
  centerSpacer: {
    width: CENTER_BTN + 24,
  },
  centerSlot: {
    position: 'absolute',
    left: '50%',
    marginLeft: -(CENTER_BTN + 24) / 2,
    top: -30,
    width: CENTER_BTN + 24,
    alignItems: 'center',
  },
  centerPressable: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerButtonWrap: {
    borderRadius: CENTER_BTN / 2,
  },
  centerButton: {
    width: CENTER_BTN,
    height: CENTER_BTN,
    borderRadius: CENTER_BTN / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.9)',
    overflow: 'hidden',
  },
  centerGloss: {
    position: 'absolute',
    top: 6,
    left: 10,
    right: 10,
    height: 14,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  centerRing: {
    position: 'absolute',
    top: -4,
    width: CENTER_BTN + 16,
    height: CENTER_BTN + 16,
    borderRadius: (CENTER_BTN + 16) / 2,
    borderWidth: 2,
  },
  centerLabel: {
    fontSize: 11,
    marginTop: 6,
    letterSpacing: 0.2,
  },
});
