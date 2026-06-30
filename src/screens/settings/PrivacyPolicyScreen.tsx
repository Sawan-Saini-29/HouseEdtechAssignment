import React, { useCallback } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenHeader } from '@/components/common';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppTheme } from '@/theme';
import { MOCK_PRIVACY_POLICY } from '@/services/mock/settingsData';

export const PrivacyPolicyScreen: React.FC = () => {
  const navigation = useNavigation();
  const { theme } = useAppTheme();
  const layout = useResponsiveLayout();

  const handleBack = useCallback(() => navigation.goBack(), [navigation]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenHeader title="Privacy Policy" onBack={handleBack} />

      <ScrollView contentContainerStyle={{ padding: layout.spacing.lg }}>
        <Text
          style={{
            color: theme.colors.text,
            fontSize: layout.fontSize.md,
            lineHeight: 24,
          }}
        >
          {MOCK_PRIVACY_POLICY}
        </Text>
      </ScrollView>
    </View>
  );
};
