import { ALL_CONTENT_ITEMS } from './contentData';
import type {
  NotificationSetting,
  DownloadItem,
  LanguageOption,
  FaqItem,
  SubscriptionOption,
} from '@/types';

export const MOCK_WATCHLIST_ITEMS = ALL_CONTENT_ITEMS.filter((_, i) => i % 3 === 0).slice(0, 12);

export const MOCK_NOTIFICATION_SETTINGS: NotificationSetting[] = [
  {
    id: 'notif-live',
    label: 'Live Match Alerts',
    description: 'Get notified when your favourite teams go live',
    enabled: true,
  },
  {
    id: 'notif-new',
    label: 'New Releases',
    description: 'Alerts for new movies and shows on your watchlist',
    enabled: true,
  },
  {
    id: 'notif-recommend',
    label: 'Recommendations',
    description: 'Personalised picks based on what you watch',
    enabled: false,
  },
  {
    id: 'notif-offers',
    label: 'Offers & Promotions',
    description: 'Subscription deals and special events',
    enabled: false,
  },
  {
    id: 'notif-download',
    label: 'Download Complete',
    description: 'Notify when offline downloads are ready',
    enabled: true,
  },
];

export const MOCK_DOWNLOADS: DownloadItem[] = [
  {
    id: 'dl-1',
    contentId: 'content-2',
    title: 'RRR',
    thumbnailUrl: 'https://picsum.photos/seed/stream2/400/600',
    size: '1.8 GB',
    downloadedAt: 'Jun 28, 2026',
    expiresAt: 'Jul 28, 2026',
  },
  {
    id: 'dl-2',
    contentId: 'content-4',
    title: 'Mirzapur',
    thumbnailUrl: 'https://picsum.photos/seed/stream4/400/600',
    size: '420 MB',
    downloadedAt: 'Jun 25, 2026',
    expiresAt: 'Jul 25, 2026',
  },
  {
    id: 'dl-3',
    contentId: 'content-8',
    title: 'Game of Thrones',
    thumbnailUrl: 'https://picsum.photos/seed/stream8/400/600',
    size: '680 MB',
    downloadedAt: 'Jun 20, 2026',
    expiresAt: 'Jul 20, 2026',
  },
  {
    id: 'dl-4',
    contentId: 'content-12',
    title: 'Deadpool & Wolverine',
    thumbnailUrl: 'https://picsum.photos/seed/stream12/400/600',
    size: '2.1 GB',
    downloadedAt: 'Jun 15, 2026',
    expiresAt: 'Jul 15, 2026',
  },
];

export const MOCK_LANGUAGES: LanguageOption[] = [
  {
    id: 'lang-hi',
    label: 'Hindi',
    nativeLabel: 'हिंदी',
    code: 'hi',
    backgroundColor: '#1B3A57',
    imageUrl: 'https://picsum.photos/seed/lang-hindi/300/400',
    isSelected: false,
  },
  {
    id: 'lang-en',
    label: 'English',
    nativeLabel: 'English',
    code: 'en',
    backgroundColor: '#5C4033',
    imageUrl: 'https://picsum.photos/seed/lang-english/300/400',
    isSelected: true,
  },
  {
    id: 'lang-ta',
    label: 'Tamil',
    nativeLabel: 'தமிழ்',
    code: 'ta',
    backgroundColor: '#6B3A2A',
    imageUrl: 'https://picsum.photos/seed/lang-tamil/300/400',
    isSelected: false,
  },
  {
    id: 'lang-te',
    label: 'Telugu',
    nativeLabel: 'తెలుగు',
    code: 'te',
    backgroundColor: '#3D3A4A',
    imageUrl: 'https://picsum.photos/seed/lang-telugu/300/400',
    isSelected: false,
  },
  {
    id: 'lang-kn',
    label: 'Kannada',
    nativeLabel: 'ಕನ್ನಡ',
    code: 'kn',
    backgroundColor: '#6B1A1A',
    imageUrl: 'https://picsum.photos/seed/lang-kannada/300/400',
    isSelected: false,
  },
  {
    id: 'lang-ml',
    label: 'Malayalam',
    nativeLabel: 'മലയാളം',
    code: 'ml',
    backgroundColor: '#4A2A4A',
    imageUrl: 'https://picsum.photos/seed/lang-malayalam/300/400',
    isSelected: false,
  },
  {
    id: 'lang-mr',
    label: 'Marathi',
    nativeLabel: 'मराठी',
    code: 'mr',
    backgroundColor: '#5A2A4A',
    imageUrl: 'https://picsum.photos/seed/lang-marathi/300/400',
    isSelected: false,
  },
  {
    id: 'lang-bn',
    label: 'Bengali',
    nativeLabel: 'বাংলা',
    code: 'bn',
    backgroundColor: '#6B2A3A',
    imageUrl: 'https://picsum.photos/seed/lang-bengali/300/400',
    isSelected: false,
  },
  {
    id: 'lang-gu',
    label: 'Gujarati',
    nativeLabel: 'ગુજરાતી',
    code: 'gu',
    backgroundColor: '#3A2A4A',
    imageUrl: 'https://picsum.photos/seed/lang-gujarati/300/400',
    isSelected: false,
  },
  {
    id: 'lang-or',
    label: 'Odia',
    nativeLabel: 'ଓଡ଼ିଆ',
    code: 'or',
    backgroundColor: '#1A4A4A',
    imageUrl: 'https://picsum.photos/seed/lang-odia/300/400',
    isSelected: false,
  },
  {
    id: 'lang-ko',
    label: 'Korean',
    nativeLabel: '한국어',
    code: 'ko',
    backgroundColor: '#1A2A4A',
    imageUrl: 'https://picsum.photos/seed/lang-korean/300/400',
    isSelected: false,
  },
  {
    id: 'lang-ja',
    label: 'Japanese',
    nativeLabel: '日本語',
    code: 'ja',
    backgroundColor: '#3A4A2A',
    imageUrl: 'https://picsum.photos/seed/lang-japanese/300/400',
    isSelected: false,
  },
];

export const MOCK_SUBSCRIPTION_PLANS: SubscriptionOption[] = [
  {
    id: 'plan-mobile',
    name: 'Mobile',
    tier: 'mobile',
    price: '₹499',
    period: '/year',
    features: ['Mobile & tablet', 'SD quality', '1 device'],
    isCurrent: false,
  },
  {
    id: 'plan-super',
    name: 'Super',
    tier: 'super',
    price: '₹899',
    period: '/year',
    features: ['All devices', 'HD quality', '2 devices', 'Downloads'],
    isCurrent: true,
    isRecommended: true,
  },
  {
    id: 'plan-premium',
    name: 'Premium',
    tier: 'premium',
    price: '₹1,499',
    period: '/year',
    features: ['All devices', '4K quality', '4 devices', 'Dolby Atmos'],
    isCurrent: false,
  },
];

export const MOCK_FAQ: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do I cancel my subscription?',
    answer:
      'Go to Profile → Manage Subscription → Cancel Plan. Your access continues until the end of the billing period.',
  },
  {
    id: 'faq-2',
    question: 'How many devices can I use?',
    answer:
      'Super plan supports 2 simultaneous streams. Premium supports up to 4 devices at once.',
  },
  {
    id: 'faq-3',
    question: 'Can I download content for offline viewing?',
    answer:
      'Yes. Tap the download icon on any title detail page. Downloads are available on Super and Premium plans.',
  },
  {
    id: 'faq-4',
    question: 'How do I change my app language?',
    answer:
      'Go to Profile → Popular Languages and select your preferred display language.',
  },
  {
    id: 'faq-5',
    question: 'How do I contact support?',
    answer:
      'Email us at support@streamflix.app or use the in-app chat. We typically respond within 24 hours.',
  },
];

export const MOCK_PRIVACY_POLICY = `Privacy Policy

Last updated: June 1, 2026

StreamFlix ("we", "our", or "us") is committed to protecting your privacy. This policy explains how we collect, use, and safeguard your information.

Information We Collect
• Account details such as name, email, and profile photo
• Viewing history and preferences to personalise recommendations
• Device information and app usage analytics

How We Use Your Information
• To provide and improve our streaming service
• To send notifications you have opted into
• To process subscriptions and payments

Data Sharing
We do not sell your personal data. We may share limited information with payment processors and content partners as required to deliver the service.

Your Rights
You may request access to, correction of, or deletion of your personal data by contacting privacy@streamflix.app.

Security
We use industry-standard encryption to protect your data in transit and at rest.

Contact
For privacy-related questions, email privacy@streamflix.app.`;
