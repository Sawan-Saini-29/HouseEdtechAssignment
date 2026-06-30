import React from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import { useAppTheme } from '@/theme';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { STRINGS } from '@/constants';
import type { ContentDetail } from '@/types';

interface MetadataSectionProps {
  content: ContentDetail;
}

export const MetadataSection: React.FC<MetadataSectionProps> = React.memo(({ content }) => {
  const { theme } = useAppTheme();
  const layout = useResponsiveLayout();

  const metadataItems = [
    { label: STRINGS.detail.director, value: content.director },
    { label: STRINGS.detail.releaseDate, value: content.releaseDate },
    { label: STRINGS.detail.cast, value: content.cast.join(', ') },
    ...(content.seasons
      ? [{ label: STRINGS.detail.seasons, value: String(content.seasons) }]
      : []),
  ];

  return (
    <View style={{ paddingHorizontal: layout.spacing.lg, marginBottom: layout.spacing.xl }}>
      <Text
        style={{
          color: theme.colors.textSecondary,
          fontSize: layout.fontSize.md,
          lineHeight: layout.fontSize.md * 1.6,
          marginBottom: layout.spacing.lg,
        }}
      >
        {content.description}
      </Text>

      {metadataItems.map((item) => (
        <View
          key={item.label}
          style={{
            flexDirection: 'row',
            marginBottom: layout.spacing.md,
            gap: layout.spacing.md,
          }}
        >
          <Text
            style={{
              color: theme.colors.text,
              fontSize: layout.fontSize.md,
              fontWeight: '600',
              width: layout.wp(28),
            }}
          >
            {item.label}
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: layout.fontSize.md,
              flex: 1,
              lineHeight: layout.fontSize.md * 1.4,
            }}
          >
            {item.value}
          </Text>
        </View>
      ))}
    </View>
  );
});

MetadataSection.displayName = 'MetadataSection';
