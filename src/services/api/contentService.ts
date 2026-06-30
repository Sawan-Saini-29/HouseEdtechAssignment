import type { HomeFeedData, ContentDetail, ContentCategory, ContentItem, FetchOptions, ServiceResponse } from '@/types';
import { simulateNetworkRequest, simulatePaginatedRequest } from './httpClient';
import { MOCK_HEROES, MOCK_CATEGORIES, MOCK_CONTENT_DETAILS } from '../mock/contentData';
import { MOCK_SPORTS_CATEGORIES } from '../mock/sportsData';

const SPORTS_ITEMS = MOCK_SPORTS_CATEGORIES.flatMap((category) => category.items);

const createDetailFromItem = (item: ContentItem): ContentDetail => ({
  ...item,
  cast: ['Star Player', 'Team Captain', 'Coach', 'Commentator'],
  director: 'Live Sports',
  releaseDate: `June 2024`,
  similarContent: SPORTS_ITEMS.filter((sport) => sport.id !== item.id).slice(0, 4),
});

export const fetchHomeFeed = async (
  options?: FetchOptions
): Promise<ServiceResponse<HomeFeedData>> => {
  return simulateNetworkRequest(
    {
      heroes: MOCK_HEROES,
      categories: MOCK_CATEGORIES,
    },
    options
  );
};

export const fetchContentDetail = async (
  contentId: string,
  options?: FetchOptions
): Promise<ServiceResponse<ContentDetail>> => {
  const detail =
    MOCK_CONTENT_DETAILS[contentId] ??
    (() => {
      const sportItem = SPORTS_ITEMS.find((item) => item.id === contentId);
      return sportItem ? createDetailFromItem(sportItem) : undefined;
    })();

  if (!detail) {
    await simulateNetworkRequest(null, options);
    return {
      success: false,
      error: { message: 'Content not found', code: 'NOT_FOUND' },
    };
  }

  return simulateNetworkRequest(detail, options);
};

export const fetchCategoryById = async (
  categoryId: string,
  options?: FetchOptions
): Promise<ServiceResponse<ContentCategory>> => {
  const category = MOCK_CATEGORIES.find((c) => c.id === categoryId);

  if (!category) {
    await simulateNetworkRequest(null, options);
    return {
      success: false,
      error: { message: 'Category not found', code: 'NOT_FOUND' },
    };
  }

  return simulateNetworkRequest(category, options);
};

export const fetchCategoriesPaginated = async (
  options?: FetchOptions
): Promise<ServiceResponse<{ data: ContentCategory[]; page: number; totalPages: number; hasMore: boolean }>> => {
  return simulatePaginatedRequest(MOCK_CATEGORIES, {
    ...options,
    limit: options?.limit ?? 3,
  });
};
