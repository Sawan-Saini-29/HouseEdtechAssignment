import React, { useCallback } from 'react';
import { View, Text, ScrollView, Pressable, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScreenHeader } from '@/components/common';
import { useProfile } from '@/hooks';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppTheme } from '@/theme';
import { MOCK_SUBSCRIPTION_PLANS } from '@/services/mock/settingsData';

export const ManageSubscriptionScreen: React.FC = () => {
  const navigation = useNavigation();
  const { theme } = useAppTheme();
  const layout = useResponsiveLayout();
  const { profile } = useProfile();

  const handleBack = useCallback(() => navigation.goBack(), [navigation]);

  const handleSelectPlan = useCallback((planName: string) => {
    Alert.alert('Plan Selected', `You selected the ${planName} plan. This is a demo action.`);
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenHeader title="Manage Subscription" onBack={handleBack} />

      <ScrollView contentContainerStyle={{ padding: layout.spacing.lg }}>
        {profile.data && (
          <View
            style={{
              backgroundColor: theme.colors.card,
              borderRadius: layout.radius.lg,
              padding: layout.spacing.lg,
              marginBottom: layout.spacing.xl,
              borderWidth: 1,
              borderColor: theme.colors.border,
            }}
          >
            <Text style={{ color: theme.colors.textSecondary, fontSize: layout.fontSize.sm }}>
              Current Plan
            </Text>
            <Text
              style={{
                color: theme.colors.text,
                fontSize: layout.fontSize.xl,
                fontWeight: '700',
                marginTop: layout.spacing.xs,
              }}
            >
              {profile.data.subscription.name}
            </Text>
            <Text style={{ color: theme.colors.textSecondary, fontSize: layout.fontSize.sm, marginTop: layout.spacing.xs }}>
              Active until {profile.data.subscription.expiresAt}
            </Text>
          </View>
        )}

        {MOCK_SUBSCRIPTION_PLANS.map((plan) => (
          <Pressable
            key={plan.id}
            onPress={() => handleSelectPlan(plan.name)}
            style={{
              backgroundColor: theme.colors.card,
              borderRadius: layout.radius.lg,
              padding: layout.spacing.lg,
              marginBottom: layout.spacing.md,
              borderWidth: plan.isCurrent ? 2 : 1,
              borderColor: plan.isCurrent ? theme.colors.primary : theme.colors.border,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ color: theme.colors.text, fontSize: layout.fontSize.lg, fontWeight: '700' }}>
                {plan.name}
              </Text>
              {plan.isRecommended && (
                <View
                  style={{
                    backgroundColor: theme.colors.accent,
                    paddingHorizontal: layout.spacing.sm,
                    paddingVertical: layout.spacing.xs,
                    borderRadius: layout.radius.sm,
                  }}
                >
                  <Text style={{ color: '#FFF', fontSize: layout.fontSize.xs, fontWeight: '700' }}>
                    RECOMMENDED
                  </Text>
                </View>
              )}
              {plan.isCurrent && (
                <Text style={{ color: theme.colors.primary, fontSize: layout.fontSize.sm, fontWeight: '600' }}>
                  Current
                </Text>
              )}
            </View>
            <Text style={{ color: theme.colors.primary, fontSize: layout.fontSize.xl, fontWeight: '700', marginTop: layout.spacing.sm }}>
              {plan.price}
              <Text style={{ color: theme.colors.textSecondary, fontSize: layout.fontSize.sm, fontWeight: '400' }}>
                {plan.period}
              </Text>
            </Text>
            {plan.features.map((feature) => (
              <View
                key={feature}
                style={{ flexDirection: 'row', alignItems: 'center', marginTop: layout.spacing.sm }}
              >
                <MaterialCommunityIcons name="check" size={16} color={theme.colors.success} />
                <Text style={{ color: theme.colors.textSecondary, fontSize: layout.fontSize.sm, marginLeft: layout.spacing.sm }}>
                  {feature}
                </Text>
              </View>
            ))}
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};
