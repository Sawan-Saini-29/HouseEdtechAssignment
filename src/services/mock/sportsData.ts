import type { ContentItem, SportsCategory } from '@/types';

const IMG = (id: number, w = 400, h = 225) =>
  `https://picsum.photos/seed/sport${id}/${w}/${h}`;

const createMatch = (
  id: number,
  title: string,
  overrides: Partial<ContentItem> = {}
): ContentItem => ({
  id: `sport-${id}`,
  title,
  description: 'Watch live action and highlights from this exciting match.',
  thumbnailUrl: IMG(id),
  bannerUrl: IMG(id, 1200, 675),
  type: 'live',
  genres: ['Sports'],
  rating: 'U',
  year: 2024,
  language: 'Hindi',
  isLive: true,
  ...overrides,
});

export const MOCK_SPORTS_CATEGORIES: SportsCategory[] = [
  {
    id: 'sport-cricket',
    title: 'Cricket',
    icon: 'cricket',
    items: [
      createMatch(101, 'IPL: MI vs CSK', {
        matchScore: 'MI 142/3 (16.2)',
        genres: ['Cricket'],
        isLive: true,
      }),
      createMatch(102, 'IPL: RCB vs KKR', {
        matchScore: 'Starts 7:30 PM',
        genres: ['Cricket'],
        isLive: false,
        type: 'sports',
      }),
      createMatch(103, 'India vs Australia T20', {
        matchScore: 'IND 189/4',
        genres: ['Cricket'],
        isLive: true,
      }),
      createMatch(104, 'WPL Final Highlights', {
        matchScore: 'Full Match',
        genres: ['Cricket'],
        isLive: false,
        type: 'sports',
        duration: '3h 12m',
      }),
      createMatch(105, 'Asia Cup: Pak vs SL', {
        matchScore: 'SL 156/8',
        genres: ['Cricket'],
        isLive: true,
      }),
    ],
  },
  {
    id: 'sport-football',
    title: 'Football',
    icon: 'soccer',
    items: [
      createMatch(201, 'Premier League: Arsenal vs Liverpool', {
        matchScore: '2 - 1',
        genres: ['Football'],
        language: 'English',
        isLive: true,
      }),
      createMatch(202, 'La Liga: Real Madrid vs Barcelona', {
        matchScore: 'Starts 1:00 AM',
        genres: ['Football'],
        language: 'English',
        isLive: false,
        type: 'sports',
      }),
      createMatch(203, 'Champions League Highlights', {
        matchScore: 'Round of 16',
        genres: ['Football'],
        language: 'English',
        isLive: false,
        type: 'sports',
        duration: '1h 45m',
      }),
      createMatch(204, 'ISL: Mumbai City vs Bengaluru', {
        matchScore: '1 - 0',
        genres: ['Football'],
        isLive: true,
      }),
    ],
  },
  {
    id: 'sport-kabaddi',
    title: 'Kabaddi',
    icon: 'kabaddi',
    items: [
      createMatch(301, 'Pro Kabaddi: Patna vs Jaipur', {
        matchScore: '32 - 28',
        genres: ['Kabaddi'],
        isLive: true,
      }),
      createMatch(302, 'Pro Kabaddi: Bengal vs Puneri', {
        matchScore: 'Starts 8:00 PM',
        genres: ['Kabaddi'],
        isLive: false,
        type: 'sports',
      }),
      createMatch(303, 'Kabaddi World Cup Final', {
        matchScore: 'Full Replay',
        genres: ['Kabaddi'],
        isLive: false,
        type: 'sports',
        duration: '1h 20m',
      }),
    ],
  },
  {
    id: 'sport-racing',
    title: 'Racing & More',
    icon: 'racing-helmet',
    items: [
      createMatch(401, 'F1: Monaco Grand Prix', {
        matchScore: 'Lap 42/78',
        genres: ['Racing'],
        language: 'English',
        isLive: true,
        type: 'live',
      }),
      createMatch(402, 'MotoGP: Assen GP', {
        matchScore: 'Race Day',
        genres: ['Racing'],
        language: 'English',
        isLive: false,
        type: 'sports',
      }),
      createMatch(403, 'Wimbledon: Semi Final', {
        matchScore: 'Set 3',
        genres: ['Tennis'],
        language: 'English',
        isLive: true,
        type: 'live',
      }),
      createMatch(404, 'Hockey: India vs Germany', {
        matchScore: '2 - 2',
        genres: ['Hockey'],
        isLive: true,
      }),
    ],
  },
];

export const MOCK_LIVE_SPORTS = MOCK_SPORTS_CATEGORIES.flatMap((c) =>
  c.items.filter((item) => item.isLive)
);
