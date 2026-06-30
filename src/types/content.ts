export type ContentType = 'movie' | 'series' | 'live' | 'sports';

export type ContentRating = 'U' | 'UA 7+' | 'UA 13+' | 'UA 16+' | 'A';

export interface ContentItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  thumbnailUrl: string;
  bannerUrl: string;
  type: ContentType;
  genres: string[];
  rating: ContentRating;
  year: number;
  duration?: string;
  language: string;
  isLive?: boolean;
  isPremium?: boolean;
  matchScore?: string;
}

export interface ContentCategory {
  id: string;
  title: string;
  items: ContentItem[];
}

export interface HeroContent extends ContentItem {
  ctaLabel: string;
  tagline: string;
}

export interface Episode {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  duration: string;
  seasonNumber: number;
  episodeNumber: number;
}

export interface ContentDetail extends ContentItem {
  cast: string[];
  director: string;
  releaseDate: string;
  seasons?: number;
  episodes?: Episode[];
  similarContent: ContentItem[];
  trailerUrl?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  totalPages: number;
  hasMore: boolean;
}

export interface HomeFeedData {
  heroes: HeroContent[];
  categories: ContentCategory[];
}
