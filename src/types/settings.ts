import type { ContentItem } from './content';

export interface NotificationSetting {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

export interface DownloadItem {
  id: string;
  contentId: string;
  title: string;
  thumbnailUrl: string;
  size: string;
  downloadedAt: string;
  expiresAt: string;
}

export interface LanguageOption {
  id: string;
  label: string;
  nativeLabel: string;
  code: string;
  backgroundColor: string;
  imageUrl: string;
  isSelected: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SubscriptionOption {
  id: string;
  name: string;
  tier: 'mobile' | 'super' | 'premium';
  price: string;
  period: string;
  features: string[];
  isCurrent: boolean;
  isRecommended?: boolean;
}

export interface SportsCategory {
  id: string;
  title: string;
  icon: string;
  items: ContentItem[];
}

export interface WatchlistData {
  items: ContentItem[];
}
