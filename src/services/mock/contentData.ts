import type { ContentItem, HeroContent, ContentCategory, ContentDetail } from '@/types';

const IMG = (id: number, w = 400, h = 600) =>
  `https://picsum.photos/seed/stream${id}/${w}/${h}`;

const BANNER = (seed: string) =>
  `https://picsum.photos/seed/${seed}/1200/675`;

export const MOCK_HEROES: HeroContent[] = [
  {
    id: 'hero-1',
    title: 'The Last Kingdom',
    subtitle: 'Season 5 Now Streaming',
    tagline: 'Destiny is forged in battle',
    ctaLabel: 'Watch Now',
    description:
      'As Alfred the Great defends his kingdom from Norse invaders, Uhtred – born a Saxon but raised by Vikings – seeks to claim his ancestral birthright.',
    thumbnailUrl: IMG(1),
    bannerUrl: BANNER('hero-last-kingdom'),
    type: 'series',
    genres: ['Action', 'Drama', 'Historical'],
    rating: 'UA 16+',
    year: 2024,
    duration: '45m per ep',
    language: 'English',
    isPremium: true,
  },
  {
    id: 'hero-2',
    title: 'RRR',
    subtitle: 'Oscar Winning Epic',
    tagline: 'Roar of revolution',
    ctaLabel: 'Watch Now',
    description:
      'A fictional story about two legendary revolutionaries who journey away from home before they began fighting for their country in the 1920s.',
    thumbnailUrl: IMG(2),
    bannerUrl: BANNER('hero-rrr-movie'),
    type: 'movie',
    genres: ['Action', 'Drama'],
    rating: 'UA 13+',
    year: 2022,
    duration: '3h 2m',
    language: 'Telugu',
    isPremium: true,
  },
  {
    id: 'hero-3',
    title: 'Mirzapur',
    subtitle: 'New Season Out Now',
    tagline: 'Power. Blood. Revenge.',
    ctaLabel: 'Watch Now',
    description:
      'The iron-fisted Akhandanand Tripathi is a millionaire carpet exporter and the mafia don of Mirzapur.',
    thumbnailUrl: IMG(4),
    bannerUrl: BANNER('hero-mirzapur'),
    type: 'series',
    genres: ['Crime', 'Drama'],
    rating: 'A',
    year: 2024,
    duration: '50m per ep',
    language: 'Hindi',
    isPremium: true,
  },
  {
    id: 'hero-4',
    title: 'IPL: MI vs CSK',
    subtitle: 'Live Match Tonight',
    tagline: 'The greatest rivalry in cricket',
    ctaLabel: 'Watch Live',
    description:
      'Mumbai Indians take on Chennai Super Kings in a high-stakes clash under the lights.',
    thumbnailUrl: IMG(17),
    bannerUrl: BANNER('hero-ipl-live'),
    type: 'live',
    genres: ['Cricket', 'Sports'],
    rating: 'U',
    year: 2024,
    language: 'Hindi',
    isLive: true,
    matchScore: 'MI 142/3',
  },
];

export const MOCK_HERO = MOCK_HEROES[0];

const createItem = (
  id: number,
  title: string,
  overrides: Partial<ContentItem> = {}
): ContentItem => ({
  id: `content-${id}`,
  title,
  description: `An epic story of courage, loyalty, and destiny unfolding across breathtaking landscapes.`,
  thumbnailUrl: IMG(id),
  bannerUrl: BANNER(`banner-${id}`),
  type: 'series',
  genres: ['Drama', 'Action'],
  rating: 'UA 13+',
  year: 2024,
  duration: '2h 15m',
  language: 'Hindi',
  ...overrides,
});

export const MOCK_CATEGORIES: ContentCategory[] = [
  {
    id: 'cat-trending',
    title: 'Trending Now',
    items: [
      createItem(2, 'RRR', { type: 'movie', genres: ['Action', 'Drama'], rating: 'UA 13+', isPremium: true }),
      createItem(3, 'Pushpa 2', { type: 'movie', genres: ['Action', 'Thriller'], year: 2024 }),
      createItem(4, 'Mirzapur', { type: 'series', genres: ['Crime', 'Drama'], duration: '50m per ep' }),
      createItem(5, 'Loki S2', { type: 'series', genres: ['Sci-Fi', 'Action'], language: 'English' }),
      createItem(6, 'Jawan', { type: 'movie', genres: ['Action'], rating: 'UA 16+' }),
      createItem(7, 'The Mandalorian', { type: 'series', language: 'English' }),
    ],
  },
  {
    id: 'cat-continue',
    title: 'Continue Watching',
    items: [
      createItem(8, 'Game of Thrones', { type: 'series', duration: '55m per ep' }),
      createItem(9, 'Avengers: Endgame', { type: 'movie', duration: '3h 1m' }),
      createItem(10, 'Breaking Bad', { type: 'series' }),
      createItem(11, 'Dangal', { type: 'movie', language: 'Hindi' }),
    ],
  },
  {
    id: 'cat-new',
    title: 'New Releases',
    items: [
      createItem(12, 'Deadpool & Wolverine', { type: 'movie', year: 2024, isPremium: true }),
      createItem(13, 'House of the Dragon', { type: 'series' }),
      createItem(14, 'Stree 2', { type: 'movie', language: 'Hindi' }),
      createItem(15, 'The Boys S4', { type: 'series' }),
      createItem(16, 'Kalki 2898 AD', { type: 'movie', genres: ['Sci-Fi', 'Action'] }),
    ],
  },
  {
    id: 'cat-live',
    title: 'Live Sports',
    items: [
      createItem(17, 'IPL: MI vs CSK', {
        type: 'live',
        isLive: true,
        matchScore: 'MI 142/3',
        genres: ['Cricket'],
        duration: undefined,
      }),
      createItem(18, 'Premier League Live', {
        type: 'live',
        isLive: true,
        matchScore: '2 - 1',
        genres: ['Football'],
        language: 'English',
      }),
      createItem(19, 'Pro Kabaddi', { type: 'sports', isLive: true, genres: ['Kabaddi'] }),
      createItem(20, 'F1: Monaco GP', { type: 'sports', genres: ['Racing'], language: 'English' }),
    ],
  },
  {
    id: 'cat-regional',
    title: 'Regional Hits',
    items: [
      createItem(21, 'Kantara', { language: 'Kannada', type: 'movie' }),
      createItem(22, 'Vikram', { language: 'Tamil', type: 'movie' }),
      createItem(23, 'RRR Telugu', { language: 'Telugu', type: 'movie' }),
      createItem(24, 'Drishyam 2', { language: 'Malayalam', type: 'movie' }),
      createItem(25, 'Gangubai', { language: 'Hindi', type: 'movie' }),
    ],
  },
];

export const MOCK_CONTENT_DETAILS: Record<string, ContentDetail> = {};

MOCK_HEROES.forEach((hero, heroIndex) => {
  MOCK_CONTENT_DETAILS[hero.id] = {
    ...hero,
    cast: ['Lead Actor', 'Supporting Actor', 'Veteran Star', 'Rising Talent'],
    director: 'Acclaimed Director',
    releaseDate: `March ${heroIndex + 1}, ${hero.year}`,
    seasons: hero.type === 'series' ? 3 : undefined,
    episodes:
      hero.type === 'series'
        ? Array.from({ length: 6 }, (_, i) => ({
            id: `${hero.id}-ep-${i + 1}`,
            title: `Episode ${i + 1}`,
            description: 'A gripping chapter in an unforgettable saga.',
            thumbnailUrl: IMG(100 + heroIndex * 10 + i, 300, 170),
            duration: '42m',
            seasonNumber: 1,
            episodeNumber: i + 1,
          }))
        : undefined,
    similarContent: MOCK_CATEGORIES[0].items.slice(0, 4),
  };
});

// Enrich primary hero with fuller episode list
MOCK_CONTENT_DETAILS['hero-1'] = {
  ...MOCK_CONTENT_DETAILS['hero-1'],
  cast: ['Alexander Dreymon', 'Emily Cox', 'David Dawson', 'Eliza Butterworth'],
  director: 'Peter Hoar',
  releaseDate: 'March 15, 2024',
  seasons: 5,
  episodes: Array.from({ length: 10 }, (_, i) => ({
    id: `ep-${i + 1}`,
    title: `Episode ${i + 1}: ${['The Uhtred', 'The Burning', 'The Fury', 'The Reckoning', 'The Sword'][i % 5]}`,
    description: 'Uhtred faces impossible odds as alliances shift and battles rage across the kingdom.',
    thumbnailUrl: IMG(100 + i, 300, 170),
    duration: '45m',
    seasonNumber: 5,
    episodeNumber: i + 1,
  })),
};

// Generate details for all content items
MOCK_CATEGORIES.forEach((category) => {
  category.items.forEach((item) => {
    if (!MOCK_CONTENT_DETAILS[item.id]) {
      MOCK_CONTENT_DETAILS[item.id] = {
        ...item,
        cast: ['Lead Actor', 'Supporting Actor', 'Veteran Star', 'Rising Talent'],
        director: 'Acclaimed Director',
        releaseDate: `January ${Math.floor(Math.random() * 28) + 1}, ${item.year}`,
        seasons: item.type === 'series' ? 3 : undefined,
        episodes:
          item.type === 'series'
            ? Array.from({ length: 8 }, (_, i) => ({
                id: `${item.id}-ep-${i + 1}`,
                title: `Episode ${i + 1}`,
                description: 'A gripping chapter in an unforgettable saga.',
                thumbnailUrl: IMG(parseInt(item.id.split('-')[1]) * 10 + i, 300, 170),
                duration: '42m',
                seasonNumber: 1,
                episodeNumber: i + 1,
              }))
            : undefined,
        similarContent: MOCK_CATEGORIES[1].items.slice(0, 4),
      };
    }
  });
});

export const ALL_CONTENT_ITEMS: ContentItem[] = [
  ...MOCK_HEROES,
  ...MOCK_CATEGORIES.flatMap((c) => c.items),
];
