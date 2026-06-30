import React, { useCallback, useMemo } from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LanguageCard } from '@/components/settings';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppTheme, useLanguage } from '@/theme';
import type { LanguageOption } from '@/types';

const getLanguageColumns = (screenWidth: number, isTablet: boolean) => {
  if (isTablet || screenWidth >= 900) return 5;
  if (screenWidth >= 600) return 4;
  if (screenWidth >= 400) return 3;
  return 2;
};

export const AppLanguageScreen: React.FC = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { theme } = useAppTheme();
  const layout = useResponsiveLayout();
  const { languages, setSelectedLanguage, isReady } = useLanguage();

  const columns = getLanguageColumns(layout.screenWidth, layout.isTablet);
  const horizontalPadding = layout.spacing.lg;
  const gap = layout.spacing.sm;
  const cardWidth =
    (layout.screenWidth - horizontalPadding * 2 - gap * (columns - 1)) / columns;

  const handleBack = useCallback(() => navigation.goBack(), [navigation]);

  const handleSelect = useCallback(
    (selected: LanguageOption) => {
      setSelectedLanguage(selected.id);
    },
    [setSelectedLanguage]
  );

  const rows = useMemo(() => {
    const result: LanguageOption[][] = [];
    for (let i = 0; i < languages.length; i += columns) {
      result.push(languages.slice(i, i + columns));
    }
    return result;
  }, [languages, columns]);

  if (!isReady) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: theme.colors.background,
        }}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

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
          Popular Languages
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: horizontalPadding,
          paddingBottom: insets.bottom + layout.spacing.xl,
        }}
      >
        {rows.map((row, rowIndex) => (
          <View
            key={`row-${rowIndex}`}
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
              gap,
            }}
          >
            {row.map((language) => (
              <LanguageCard
                key={language.id}
                language={language}
                width={cardWidth}
                onPress={handleSelect}
              />
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};
