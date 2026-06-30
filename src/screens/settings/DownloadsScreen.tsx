import React, { useCallback } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { ScreenHeader, AppImage, EmptyState } from '@/components/common';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppTheme } from '@/theme';
import { STRINGS } from '@/constants';
import { MOCK_DOWNLOADS } from '@/services/mock/settingsData';
import type { RootStackParamList } from '@/types';

export const DownloadsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { theme } = useAppTheme();
  const layout = useResponsiveLayout();

  const handleBack = useCallback(() => navigation.goBack(), [navigation]);

  const handleItemPress = useCallback(
    (contentId: string) => {
      navigation.navigate('Detail', { contentId });
    },
    [navigation]
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenHeader title={STRINGS.profile.downloads} onBack={handleBack} />

      {MOCK_DOWNLOADS.length === 0 ? (
        <EmptyState
          title="No downloads yet"
          message="Download movies and shows to watch offline on the go."
          icon="download-off"
        />
      ) : (
        <ScrollView contentContainerStyle={{ padding: layout.spacing.lg }}>
          {MOCK_DOWNLOADS.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => handleItemPress(item.contentId)}
              style={{
                flexDirection: 'row',
                backgroundColor: theme.colors.card,
                borderRadius: layout.radius.lg,
                padding: layout.spacing.md,
                marginBottom: layout.spacing.md,
                borderWidth: 1,
                borderColor: theme.colors.border,
              }}
            >
              <AppImage
                uri={item.thumbnailUrl}
                width={layout.scale(72)}
                height={layout.scale(108)}
                borderRadius={layout.radius.md}
              />
              <View style={{ flex: 1, marginLeft: layout.spacing.md, justifyContent: 'center' }}>
                <Text
                  style={{
                    color: theme.colors.text,
                    fontSize: layout.fontSize.md,
                    fontWeight: '600',
                  }}
                  numberOfLines={2}
                >
                  {item.title}
                </Text>
                <Text
                  style={{
                    color: theme.colors.textSecondary,
                    fontSize: layout.fontSize.sm,
                    marginTop: layout.spacing.xs,
                  }}
                >
                  {item.size} · Downloaded {item.downloadedAt}
                </Text>
                <Text
                  style={{
                    color: theme.colors.textSecondary,
                    fontSize: layout.fontSize.xs,
                    marginTop: layout.spacing.xs,
                  }}
                >
                  Expires {item.expiresAt}
                </Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
};
