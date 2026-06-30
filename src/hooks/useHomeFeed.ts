import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchHomeFeed, fetchCategoriesPaginated } from '@/services/api';
import type { HomeFeedData, ContentCategory, ApiState } from '@/types';

interface UseHomeFeedReturn extends ApiState<HomeFeedData> {
  refresh: () => Promise<void>;
  isRefreshing: boolean;
}

export const useHomeFeed = (): UseHomeFeedReturn => {
  const [state, setState] = useState<ApiState<HomeFeedData>>({
    data: null,
    status: 'idle',
    error: null,
  });
  const [isRefreshing, setIsRefreshing] = useState(false);

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setIsRefreshing(true);
    } else {
      setState((prev) => ({ ...prev, status: 'loading', error: null }));
    }

    const response = await fetchHomeFeed(isRefresh ? { delay: 600 } : undefined);

    if (response.success && response.data) {
      setState({ data: response.data, status: 'success', error: null });
    } else {
      setState({
        data: null,
        status: 'error',
        error: response.error?.message ?? 'Failed to load feed',
      });
    }

    setIsRefreshing(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const refresh = useCallback(async () => {
    await load(true);
  }, [load]);

  return { ...state, refresh, isRefreshing };
};

interface UseInfiniteCategoriesReturn {
  categories: ContentCategory[];
  status: ApiState<ContentCategory[]>['status'];
  error: string | null;
  loadMore: () => void;
  hasMore: boolean;
  isLoadingMore: boolean;
}

const dedupeCategories = (categories: ContentCategory[]): ContentCategory[] => {
  const seen = new Set<string>();
  return categories.filter((category) => {
    if (seen.has(category.id)) return false;
    seen.add(category.id);
    return true;
  });
};

export const useInfiniteCategories = (): UseInfiniteCategoriesReturn => {
  const [categories, setCategories] = useState<ContentCategory[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [status, setStatus] = useState<ApiState<ContentCategory[]>['status']>('idle');
  const [error, setError] = useState<string | null>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const isLoadingMoreRef = useRef(false);

  const loadPage = useCallback(async (pageNum: number, append = false) => {
    if (pageNum === 1) {
      setStatus('loading');
    } else {
      setIsLoadingMore(true);
      isLoadingMoreRef.current = true;
    }

    const response = await fetchCategoriesPaginated({ page: pageNum, limit: 2 });

    if (response.success && response.data) {
      setCategories((prev) =>
        dedupeCategories(
          append ? [...prev, ...response.data!.data] : response.data!.data
        )
      );
      setHasMore(response.data.hasMore);
      setPage(pageNum);
      setStatus('success');
      setError(null);
    } else {
      setError(response.error?.message ?? 'Failed to load categories');
      setStatus('error');
    }

    setIsLoadingMore(false);
    isLoadingMoreRef.current = false;
  }, []);

  useEffect(() => {
    loadPage(1);
  }, [loadPage]);

  const loadMore = useCallback(() => {
    if (!hasMore || isLoadingMore || isLoadingMoreRef.current || status === 'loading') {
      return;
    }
    loadPage(page + 1, true);
  }, [hasMore, isLoadingMore, status, page, loadPage]);

  return { categories, status, error, loadMore, hasMore, isLoadingMore };
};
