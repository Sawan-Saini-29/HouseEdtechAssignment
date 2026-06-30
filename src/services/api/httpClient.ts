import { APP_CONFIG } from '@/constants';
import { artificialDelay } from '@/utils/helpers';
import type { FetchOptions, ServiceResponse } from '@/types';

export const simulateNetworkRequest = async <T>(
  data: T,
  options: FetchOptions = {}
): Promise<ServiceResponse<T>> => {
  const delay = options.delay ?? APP_CONFIG.API_DELAY_MS;

  await artificialDelay(delay);

  // Simulate occasional network failure (5% chance) - disabled for demo stability
  // if (Math.random() < 0.05) {
  //   return { success: false, error: { message: 'Network request failed', code: 'NETWORK_ERROR' } };
  // }

  return { success: true, data };
};

export const simulatePaginatedRequest = async <T>(
  allItems: T[],
  options: FetchOptions = {}
): Promise<ServiceResponse<{ data: T[]; page: number; totalPages: number; hasMore: boolean }>> => {
  const page = options.page ?? 1;
  const limit = options.limit ?? APP_CONFIG.PAGINATION_PAGE_SIZE;
  const delay = options.delay ?? APP_CONFIG.API_DELAY_MS;

  await artificialDelay(delay);

  const start = (page - 1) * limit;
  const end = start + limit;
  const data = allItems.slice(start, end);
  const totalPages = Math.ceil(allItems.length / limit);

  return {
    success: true,
    data: {
      data,
      page,
      totalPages,
      hasMore: page < totalPages,
    },
  };
};
