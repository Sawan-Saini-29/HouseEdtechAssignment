import React, { useCallback } from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { AppImage } from '@/components/common';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import type { LanguageOption } from '@/types';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface LanguageCardProps {
  language: LanguageOption;
  width: number;
  onPress: (language: LanguageOption) => void;
}

export const LanguageCard: React.FC<LanguageCardProps> = React.memo(
  ({ language, width, onPress }) => {
    const layout = useResponsiveLayout();
    const scale = useSharedValue(1);
    const cardHeight = layout.scale(88);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const handlePressIn = useCallback(() => {
      scale.value = withSpring(0.96, { damping: 15, stiffness: 300 });
    }, [scale]);

    const handlePressOut = useCallback(() => {
      scale.value = withSpring(language.isSelected ? 1.04 : 1, { damping: 15, stiffness: 300 });
    }, [scale, language.isSelected]);

    const handlePress = useCallback(() => onPress(language), [onPress, language]);

    return (
      <AnimatedPressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          {
            width,
            height: cardHeight,
            borderRadius: layout.radius.md,
            overflow: 'hidden',
            marginBottom: layout.spacing.sm,
          },
          animatedStyle,
          language.isSelected && {
            ...Platform.select({
              ios: {
                shadowColor: '#FFFFFF',
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.35,
                shadowRadius: 10,
              },
              android: { elevation: 8 },
              default: {},
            }),
          },
        ]}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: language.backgroundColor,
            borderRadius: layout.radius.md,
            borderWidth: language.isSelected ? 2 : 0,
            borderColor: 'rgba(255,255,255,0.6)',
            overflow: 'hidden',
          }}
        >
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              paddingLeft: layout.spacing.md,
              paddingRight: width * 0.42,
              zIndex: 2,
            }}
          >
            <Text
              style={{
                color: '#FFFFFF',
                fontSize: layout.fontSize.lg,
                fontWeight: '700',
                lineHeight: layout.fontSize.lg * 1.2,
              }}
              numberOfLines={1}
            >
              {language.nativeLabel}
            </Text>
            <Text
              style={{
                color: 'rgba(255,255,255,0.75)',
                fontSize: layout.fontSize.sm,
                marginTop: layout.spacing.xs,
                fontWeight: '500',
              }}
              numberOfLines={1}
            >
              {language.label}
            </Text>
          </View>

          <View
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              bottom: 0,
              width: width * 0.48,
            }}
          >
            <AppImage
              uri={language.imageUrl}
              flex={1}
              borderRadius={0}
              showLoader={false}
            />
            <LinearGradient
              colors={[language.backgroundColor, 'transparent']}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 0.6, y: 0.5 }}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: '55%',
              }}
            />
          </View>
        </View>
      </AnimatedPressable>
    );
  }
);

LanguageCard.displayName = 'LanguageCard';
