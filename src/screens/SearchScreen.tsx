import React, { useCallback, useMemo, useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  SearchBar,
  ContentCard,
  EmptyState,
  ResponsiveGrid,
} from '@/components/common';
import { useSearch } from '@/hooks';
import { useResponsiveLayout } from '@/hooks/useResponsiveLayout';
import { useAppTheme } from '@/theme';
import { STRINGS } from '@/constants';
import type { ContentItem, RootStackParamList } from '@/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const TRENDING_SEARCHES = ['RRR', 'IPL Live', 'Mirzapur', 'Cricket', 'Action', 'Football'];

const GENRE_CHIPS = [
  { label: 'Action', icon: 'sword-cross' as const },
  { label: 'Drama', icon: 'drama-masks' as const },
  { label: 'Cricket', icon: 'cricket' as const },
  { label: 'Football', icon: 'soccer' as const },
  { label: 'Sci-Fi', icon: 'rocket-launch' as const },
  { label: 'Crime', icon: 'police-badge' as const },
];

export const SearchScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { theme } = useAppTheme();
  const layout = useResponsiveLayout();
  const [query, setQuery] = useState('');
  const { results, hasQuery, isEmpty } = useSearch(query);

  const handleItemPress = useCallback(
    (item: ContentItem) => {
      navigation.navigate('Detail', { contentId: item.id });
    },
    [navigation]
  );

  const renderGridItem = useCallback(
    (item: ContentItem) => (
      <ContentCard item={item} onPress={handleItemPress} variant="grid" />
    ),
    [handleItemPress]
  );

  const keyExtractor = useCallback((item: ContentItem) => item.id, []);

  const resultHeader = useMemo(
    () => (
      <View style={{ paddingHorizontal: layout.spacing.lg, paddingBottom: layout.spacing.md }}>
        <Text style={{ color: theme.colors.textSecondary, fontSize: layout.fontSize.sm }}>
          {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
        </Text>
      </View>
    ),
    [layout, theme, results.length, query]
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background, paddingTop: insets.top }}>
      <Text
        style={{
          fontSize: layout.fontSize.xl,
          fontWeight: '700',
          color: theme.colors.text,
          paddingHorizontal: layout.spacing.lg,
          paddingTop: layout.spacing.md,
          paddingBottom: layout.spacing.sm,
        }}
      >
        {STRINGS.tabs.search}
      </Text>

      <SearchBar value={query} onChangeText={setQuery} autoFocus={false} />

      {isEmpty ? (
        <EmptyState
          title={STRINGS.common.noResults}
          message={`No results for "${query}". Try a different title, genre, or language.`}
          icon="magnify-close"
        />
      ) : hasQuery ? (
        <ResponsiveGrid
          data={results}
          keyExtractor={keyExtractor}
          renderItem={renderGridItem}
          ListHeaderComponent={resultHeader}
          contentContainerStyle={{
            paddingBottom: insets.bottom + layout.spacing.lg,
          }}
        />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: insets.bottom + layout.spacing.xl }}
        >
          <View style={{ marginBottom: layout.spacing.xl }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: layout.spacing.lg,
                marginBottom: layout.spacing.md,
              }}
            >
              <View
                style={{
                  width: layout.scale(28),
                  height: layout.scale(28),
                  borderRadius: layout.radius.md,
                  backgroundColor: `${theme.colors.accent}22`,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: layout.spacing.sm,
                }}
              >
                <MaterialCommunityIcons
                  name="trending-up"
                  size={layout.icon.sm}
                  color={theme.colors.accent}
                />
              </View>
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: layout.fontSize.md,
                  fontWeight: '700',
                }}
              >
                Trending Now
              </Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                paddingHorizontal: layout.spacing.lg,
                gap: layout.spacing.sm,
              }}
            >
              {TRENDING_SEARCHES.map((term) => (
                <Pressable
                  key={term}
                  onPress={() => setQuery(term)}
                  style={({ pressed }) => ({
                    paddingHorizontal: layout.spacing.lg,
                    paddingVertical: layout.spacing.md,
                    borderRadius: layout.radius.full,
                    backgroundColor: pressed ? theme.colors.primary : theme.colors.card,
                    borderWidth: 1,
                    borderColor: pressed ? theme.colors.primary : theme.colors.border,
                  })}
                >
                  {({ pressed }) => (
                    <Text
                      style={{
                        color: pressed ? '#FFFFFF' : theme.colors.text,
                        fontSize: layout.fontSize.sm,
                        fontWeight: '600',
                      }}
                    >
                      {term}
                    </Text>
                  )}
                </Pressable>
              ))}
            </ScrollView>
          </View>

          <View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: layout.spacing.lg,
                marginBottom: layout.spacing.md,
              }}
            >
              <View
                style={{
                  width: layout.scale(28),
                  height: layout.scale(28),
                  borderRadius: layout.radius.md,
                  backgroundColor: `${theme.colors.textSecondary}18`,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: layout.spacing.sm,
                }}
              >
                <MaterialCommunityIcons
                  name="shape-outline"
                  size={layout.icon.sm}
                  color={theme.colors.textSecondary}
                />
              </View>
              <Text
                style={{
                  color: theme.colors.text,
                  fontSize: layout.fontSize.md,
                  fontWeight: '700',
                }}
              >
                Browse by Genre
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                paddingHorizontal: layout.spacing.lg,
                gap: layout.spacing.sm,
              }}
            >
              {GENRE_CHIPS.map((genre) => (
                <Pressable
                  key={genre.label}
                  onPress={() => setQuery(genre.label)}
                  style={({ pressed }) => ({
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: '47%',
                    paddingHorizontal: layout.spacing.md,
                    paddingVertical: layout.spacing.md,
                    borderRadius: layout.radius.lg,
                    backgroundColor: pressed ? theme.colors.surface : theme.colors.card,
                    borderWidth: 1,
                    borderColor: theme.colors.border,
                  })}
                >
                  <View
                    style={{
                      width: layout.scale(36),
                      height: layout.scale(36),
                      borderRadius: layout.radius.md,
                      backgroundColor: `${theme.colors.primary}22`,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: layout.spacing.sm,
                    }}
                  >
                    <MaterialCommunityIcons
                      name={genre.icon}
                      size={layout.icon.sm}
                      color={theme.colors.primary}
                    />
                  </View>
                  <Text
                    style={{
                      color: theme.colors.text,
                      fontSize: layout.fontSize.sm,
                      fontWeight: '600',
                      flex: 1,
                    }}
                    numberOfLines={1}
                  >
                    {genre.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );
};
