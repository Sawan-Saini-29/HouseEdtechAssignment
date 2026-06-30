import React, { useCallback, useState } from 'react';
import { View, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenHeader } from '@/components/common';
import { SettingToggleRow } from '@/components/settings';
import { useAppTheme } from '@/theme';
import { STRINGS } from '@/constants';
import { MOCK_NOTIFICATION_SETTINGS } from '@/services/mock/settingsData';
import type { NotificationSetting } from '@/types';

export const NotificationsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { theme } = useAppTheme();
  const [settings, setSettings] = useState<NotificationSetting[]>(MOCK_NOTIFICATION_SETTINGS);

  const handleBack = useCallback(() => navigation.goBack(), [navigation]);

  const handleToggle = useCallback((id: string, enabled: boolean) => {
    setSettings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, enabled } : item))
    );
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenHeader title={STRINGS.profile.notifications} onBack={handleBack} />

      <ScrollView>
        <View
          style={{
            marginHorizontal: 16,
            marginTop: 16,
            borderRadius: 12,
            backgroundColor: theme.colors.card,
            overflow: 'hidden',
          }}
        >
          {settings.map((item, index) => (
            <View
              key={item.id}
              style={{
                borderBottomWidth: index < settings.length - 1 ? 1 : 0,
                borderBottomColor: theme.colors.border,
              }}
            >
              <SettingToggleRow
                label={item.label}
                description={item.description}
                value={item.enabled}
                onValueChange={(value) => handleToggle(item.id, value)}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};
