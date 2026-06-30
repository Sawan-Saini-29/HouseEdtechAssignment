import React, { useCallback } from 'react';
import { View, Text } from 'react-native';
import { AppImage } from '@/components/common';
import { useAppTheme } from '@/theme';
import type { UserProfile } from '@/types';

interface ProfileHeaderProps {
  profile: UserProfile;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = React.memo(({ profile }) => {
  const { theme } = useAppTheme();

  return (
    <View className="items-center py-6 px-4">
      <AppImage
        uri={profile.avatarUrl}
        width={88}
        height={88}
        borderRadius={44}
      />
      <Text
        className="text-xl font-bold mt-4"
        style={{ color: theme.colors.text }}
      >
        {profile.name}
      </Text>
      <Text className="text-sm mt-1" style={{ color: theme.colors.textSecondary }}>
        {profile.email}
      </Text>

      <View className="flex-row mt-5 gap-4">
        <View
          className="flex-1 items-center py-3 rounded-xl"
          style={{ backgroundColor: theme.colors.card }}
        >
          <Text className="text-lg font-bold" style={{ color: theme.colors.primary }}>
            {profile.watchlistCount}
          </Text>
          <Text className="text-xs mt-1" style={{ color: theme.colors.textSecondary }}>
            Watchlist
          </Text>
        </View>
        <View
          className="flex-1 items-center py-3 rounded-xl"
          style={{ backgroundColor: theme.colors.card }}
        >
          <Text className="text-lg font-bold" style={{ color: theme.colors.primary }}>
            {profile.continueWatchingCount}
          </Text>
          <Text className="text-xs mt-1" style={{ color: theme.colors.textSecondary }}>
            Continue
          </Text>
        </View>
        <View
          className="flex-1 items-center py-3 rounded-xl"
          style={{ backgroundColor: theme.colors.card }}
        >
          <Text className="text-sm font-bold" style={{ color: theme.colors.accent }}>
            {profile.subscription.name}
          </Text>
          <Text className="text-xs mt-1" style={{ color: theme.colors.textSecondary }}>
            Plan
          </Text>
        </View>
      </View>
    </View>
  );
});

ProfileHeader.displayName = 'ProfileHeader';
