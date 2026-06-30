import React, { useCallback, useState } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScreenHeader, AppImage } from '@/components/common';
import { useProfile } from '@/hooks';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppTheme } from '@/theme';
import { STRINGS } from '@/constants';

export const EditProfileScreen: React.FC = () => {
  const navigation = useNavigation();
  const { theme } = useAppTheme();
  const layout = useResponsiveLayout();
  const { profile } = useProfile();

  const [name, setName] = useState(profile.data?.name ?? '');
  const [email, setEmail] = useState(profile.data?.email ?? '');

  const handleBack = useCallback(() => navigation.goBack(), [navigation]);

  const handleSave = useCallback(() => {
    Alert.alert('Profile Updated', 'Your profile changes have been saved.');
    navigation.goBack();
  }, [navigation]);

  const inputStyle = {
    backgroundColor: theme.colors.card,
    borderRadius: layout.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: layout.spacing.md,
    paddingVertical: layout.spacing.md,
    fontSize: layout.fontSize.md,
    color: theme.colors.text,
    marginTop: layout.spacing.sm,
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenHeader title={STRINGS.profile.editProfile} onBack={handleBack} />

      <ScrollView contentContainerStyle={{ padding: layout.spacing.lg }}>
        <View style={{ alignItems: 'center', marginBottom: layout.spacing.xl }}>
          <AppImage
            uri={profile.data?.avatarUrl ?? 'https://picsum.photos/seed/avatar1/200/200'}
            width={layout.scale(96)}
            height={layout.scale(96)}
            borderRadius={layout.scale(48)}
          />
          <Pressable style={{ marginTop: layout.spacing.md }}>
            <Text style={{ color: theme.colors.primary, fontSize: layout.fontSize.md, fontWeight: '600' }}>
              Change Photo
            </Text>
          </Pressable>
        </View>

        <Text style={{ color: theme.colors.textSecondary, fontSize: layout.fontSize.sm }}>Name</Text>
        <TextInput value={name} onChangeText={setName} style={inputStyle} />

        <Text
          style={{
            color: theme.colors.textSecondary,
            fontSize: layout.fontSize.sm,
            marginTop: layout.spacing.lg,
          }}
        >
          Email
        </Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={inputStyle}
        />

        <Pressable
          onPress={handleSave}
          style={{
            marginTop: layout.spacing.xl,
            backgroundColor: theme.colors.primary,
            borderRadius: layout.radius.lg,
            paddingVertical: layout.spacing.md,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#FFF', fontSize: layout.fontSize.md, fontWeight: '700' }}>
            Save Changes
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
};
