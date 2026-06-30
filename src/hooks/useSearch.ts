import { useMemo } from 'react';
import { ALL_CONTENT_ITEMS } from '@/services/mock/contentData';
import type { ContentItem } from '@/types';

const normalize = (value: string) => value.toLowerCase().trim();

export const searchContent = (query: string): ContentItem[] => {
  const term = normalize(query);
  if (!term) return [];

  return ALL_CONTENT_ITEMS.filter((item) => {
    const haystack = [
      item.title,
      item.description,
      item.language,
      ...item.genres,
      item.type,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(term);
  });
};

export const useSearch = (query: string) => {
  const results = useMemo(() => searchContent(query), [query]);

  return {
    results,
    hasQuery: query.trim().length > 0,
    isEmpty: query.trim().length > 0 && results.length === 0,
  };
};
