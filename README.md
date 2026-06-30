# StreamFlix — Disney+ Hotstar Inspired Mobile App

A high-fidelity, production-ready React Native streaming application built with **Expo**, **TypeScript**, and **NativeWind**. Inspired by Disney+ Hotstar's media streaming UX with immersive hero banners, content carousels, and a polished dark-first design.

![StreamFlix](https://img.shields.io/badge/Expo-SDK%2056-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue) ![NativeWind](https://img.shields.io/badge/NativeWind-v4-38B2AC)

## Features

### Core Screens
- **Home** — Hero banner, horizontal content carousels, categorized rows, pull-to-refresh, infinite scroll pagination
- **Detail** — Sticky animated header, rich metadata, episode list, similar content carousel
- **Profile** — User info, subscription stats, settings menu, light/dark theme toggle

### Engineering Highlights
- Strict TypeScript with centralized type definitions
- Mock API service layer with simulated network delays
- All UI text externalized to constants (no hardcoded strings in screens)
- Skeleton loaders with Reanimated shimmer animations
- Error & empty states with retry actions
- Performance-optimized FlatLists (`initialNumToRender`, `windowSize`, `getItemLayout`, `removeClippedSubviews`)
- Strategic `React.memo`, `useCallback`, `useMemo` for re-render minimization
- Optimized image loading via `expo-image` with placeholders
- Micro-interactions with `react-native-reanimated` (card press scale, fade-in, parallax header)
- Light/Dark theme engine with seamless switching

## Tech Stack

| Category | Choice |
|----------|--------|
| Framework | Expo SDK 56 (Managed Workflow) |
| Language | TypeScript (Strict Mode) |
| Styling | NativeWind v4 (Tailwind CSS) |
| Navigation | React Navigation (Native Stack + Bottom Tabs) |
| UI Library | React Native Paper |
| Animations | react-native-reanimated |
| Images | expo-image |

## Project Structure

```
hotstar-clone/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable UI (HeroBanner, ContentCard, Skeleton, etc.)
│   │   ├── home/            # Home-specific components
│   │   ├── detail/          # Detail screen components
│   │   └── profile/           # Profile screen components
│   ├── screens/             # Screen containers (data fetching + layout)
│   ├── navigation/          # Stack + Tab navigators
│   ├── services/
│   │   ├── api/             # Async service layer (mimics network calls)
│   │   └── mock/            # Mock JSON data
│   ├── hooks/               # Custom data hooks
│   ├── types/               # Centralized TypeScript interfaces
│   ├── constants/           # Strings, colors, config
│   ├── theme/               # Theme provider + Paper theme
│   └── utils/               # Helpers
├── App.tsx                  # Root entry with providers
├── global.css               # Tailwind directives
└── tailwind.config.js
```

## Architecture Overview

### Data Layer
Screens never import mock data directly. All data flows through the service layer:

```
Screen → Hook → Service → Mock Data (+ artificial delay)
```

This mirrors real API patterns and keeps UI components fully data-driven.

### Component Library Choice: React Native Paper
Selected for its mature theming system, accessibility support, and seamless integration with our custom theme provider. Paper handles complex UI primitives while NativeWind handles layout utilities.

### Performance Choices
1. **FlatList optimization** — Precomputed `getItemLayout`, conservative `windowSize`, batched rendering
2. **Image caching** — `expo-image` with `memory-disk` cache policy and recycling keys
3. **Memoization** — All list item components wrapped in `React.memo`; callbacks stabilized with `useCallback`
4. **Clipped subviews** — Enabled on horizontal carousels to reduce off-screen rendering

### Design Improvements over Hotstar
- Cleaner typography hierarchy with consistent spacing scale
- Smoother card press micro-interactions
- Unified scroll experience on detail screen with parallax header
- Accessible error/empty states with clear CTAs
- System-aware theme with manual override

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo Go app on your device (iOS/Android) OR iOS Simulator / Android Emulator

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd hotstar-clone

# Install dependencies
npm install

# Start the development server
npx expo start
```

### Running the App

| Platform | Command |
|----------|---------|
| iOS Simulator | Press `i` in terminal or `npm run ios` |
| Android Emulator | Press `a` in terminal or `npm run android` |
| Physical Device | Scan QR code with Expo Go |
| Web (preview) | Press `w` in terminal or `npm run web` |

### Expo Go Share Link
After running `npx expo start`, share the generated QR code or URL from the terminal for Expo Go access.

### Building APK (Android)

```bash
npx eas build --platform android --profile preview
```

> Requires [EAS CLI](https://docs.expo.dev/build/setup/) setup. For local builds: `npx expo run:android`.

## Demo Flow

1. **Home** — View hero banner, scroll through categorized carousels, pull down to refresh
2. **Tap any content card** — Navigate to detail screen with metadata, episodes, and similar shows
3. **Profile tab** — View user profile, toggle dark/light theme, browse settings menu
4. **Infinite scroll** — Scroll to bottom of home feed to load more categories

## Scripts

```bash
npm start          # Start Expo dev server
npm run ios        # Open in iOS simulator
npm run android    # Open in Android emulator
npm run web        # Open in web browser
npx tsc --noEmit   # TypeScript type check
```

## License

MIT — Built for House of Edtech assessment (June 2026).
