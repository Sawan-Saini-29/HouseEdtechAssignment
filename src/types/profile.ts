export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  subscription: SubscriptionPlan;
  watchlistCount: number;
  continueWatchingCount: number;
}

export interface SubscriptionPlan {
  name: string;
  tier: 'free' | 'mobile' | 'super' | 'premium';
  expiresAt: string;
  isActive: boolean;
}

export interface ProfileMenuSection {
  id: string;
  title: string;
  items: ProfileMenuItem[];
}

export interface ProfileMenuItem {
  id: string;
  label: string;
  icon: string;
  route?: string;
  badge?: string;
  destructive?: boolean;
}
