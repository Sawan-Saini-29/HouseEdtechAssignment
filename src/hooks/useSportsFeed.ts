import { useMemo } from 'react';
import { MOCK_SPORTS_CATEGORIES, MOCK_LIVE_SPORTS } from '@/services/mock/sportsData';

export const useSportsFeed = () => {
  const data = useMemo(
    () => ({
      liveMatches: MOCK_LIVE_SPORTS,
      categories: MOCK_SPORTS_CATEGORIES,
    }),
    []
  );

  return { data, status: 'success' as const };
};
