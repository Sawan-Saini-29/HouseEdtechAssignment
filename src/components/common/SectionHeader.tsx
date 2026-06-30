import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useAppTheme } from '@/theme';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';

interface SectionHeaderProps {
  title: string;
  onSeeAll?: () => void;
  seeAllLabel?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = React.memo(
  ({ title, onSeeAll, seeAllLabel = 'See All' }) => {
    const { theme } = useAppTheme();
    const layout = useResponsiveLayout();

    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: layout.spacing.lg,
          marginBottom: layout.spacing.md,
          marginTop :10
        }}
      >
        <Text
          style={{
            color: theme.colors.text,
            fontSize: layout.fontSize.lg,
            fontWeight: '700',
            flex: 1,
          }}
          numberOfLines={1}
        >
          {title}
        </Text>
        {onSeeAll && (
          <Pressable onPress={onSeeAll} hitSlop={layout.spacing.sm}>
            <Text
              style={{
                color: theme.colors.primary,
                fontSize: layout.fontSize.md,
                fontWeight: '600',
              }}
            >
              {seeAllLabel}
            </Text>
          </Pressable>
        )}
      </View>
    );
  }
);

SectionHeader.displayName = 'SectionHeader';
