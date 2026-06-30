import { useCallback, useEffect, useState } from 'react';
import { fetchContentDetail } from '@/services/api';
import type { ContentDetail, ApiState } from '@/types';

interface UseContentDetailReturn extends ApiState<ContentDetail> {
  retry: () => void;
}

export const useContentDetail = (contentId: string): UseContentDetailReturn => {
  const [state, setState] = useState<ApiState<ContentDetail>>({
    data: null,
    status: 'idle',
    error: null,
  });

  const load = useCallback(async () => {
    setState((prev) => ({ ...prev, status: 'loading', error: null }));

    const response = await fetchContentDetail(contentId);

    if (response.success && response.data) {
      setState({ data: response.data, status: 'success', error: null });
    } else {
      setState({
        data: null,
        status: 'error',
        error: response.error?.message ?? 'Failed to load content',
      });
    }
  }, [contentId]);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, retry: load };
};
