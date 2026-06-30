import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, Pressable, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScreenHeader } from '@/components/common';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppTheme } from '@/theme';
import { STRINGS } from '@/constants';
import { MOCK_FAQ } from '@/services/mock/settingsData';

export const HelpSupportScreen: React.FC = () => {
  const navigation = useNavigation();
  const { theme } = useAppTheme();
  const layout = useResponsiveLayout();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleBack = useCallback(() => navigation.goBack(), [navigation]);

  const handleEmail = useCallback(() => {
    Linking.openURL('mailto:support@streamflix.app');
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenHeader title={STRINGS.profile.help} onBack={handleBack} />

      <ScrollView contentContainerStyle={{ padding: layout.spacing.lg }}>
        <Pressable
          onPress={handleEmail}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme.colors.card,
            borderRadius: layout.radius.lg,
            padding: layout.spacing.lg,
            marginBottom: layout.spacing.xl,
            borderWidth: 1,
            borderColor: theme.colors.border,
          }}
        >
          <MaterialCommunityIcons name="email-outline" size={24} color={theme.colors.primary} />
          <View style={{ marginLeft: layout.spacing.md, flex: 1 }}>
            <Text style={{ color: theme.colors.text, fontSize: layout.fontSize.md, fontWeight: '600' }}>
              Contact Support
            </Text>
            <Text style={{ color: theme.colors.textSecondary, fontSize: layout.fontSize.sm, marginTop: 2 }}>
              support@streamflix.app
            </Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={20} color={theme.colors.textSecondary} />
        </Pressable>

        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: layout.fontSize.sm,
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: 1,
            marginBottom: layout.spacing.sm,
          }}
        >
          Frequently Asked Questions
        </Text>

        {MOCK_FAQ.map((item) => {
          const isExpanded = expandedId === item.id;
          return (
            <Pressable
              key={item.id}
              onPress={() => setExpandedId(isExpanded ? null : item.id)}
              style={{
                backgroundColor: theme.colors.card,
                borderRadius: layout.radius.lg,
                padding: layout.spacing.lg,
                marginBottom: layout.spacing.sm,
                borderWidth: 1,
                borderColor: theme.colors.border,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ flex: 1, color: theme.colors.text, fontSize: layout.fontSize.md, fontWeight: '600' }}>
                  {item.question}
                </Text>
                <MaterialCommunityIcons
                  name={isExpanded ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color={theme.colors.textSecondary}
                />
              </View>
              {isExpanded && (
                <Text
                  style={{
                    color: theme.colors.textSecondary,
                    fontSize: layout.fontSize.sm,
                    marginTop: layout.spacing.md,
                    lineHeight: 20,
                  }}
                >
                  {item.answer}
                </Text>
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};
