import { useCallback, useEffect, useState } from 'react';
import { fetchCategoryById } from '@/services/api';
import type { ContentCategory, ApiState } from '@/types';

interface UseCategoryContentReturn extends ApiState<ContentCategory> {
  retry: () => void;
}

export const useCategoryContent = (categoryId: string): UseCategoryContentReturn => {
  const [state, setState] = useState<ApiState<ContentCategory>>({
    data: null,
    status: 'idle',
    error: null,
  });

  const load = useCallback(async () => {
    setState((prev) => ({ ...prev, status: 'loading', error: null }));

    const response = await fetchCategoryById(categoryId);

    if (response.success && response.data) {
      setState({ data: response.data, status: 'success', error: null });
    } else {
      setState({
        data: null,
        status: 'error',
        error: response.error?.message ?? 'Failed to load category',
      });
    }
  }, [categoryId]);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, retry: load };
};
