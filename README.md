# Live Sports Match Tracker

Real-time sports match tracking application with dynamic updates every 5 seconds.

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build for Production
```bash
npm run build
npm run preview
```

## 🔧 Configuration

**API Endpoint:** `http://172.235.235.11/api/matches`
**Required Header:** `username` (must be an email address)

Configuration can be modified in [src/config.ts](src/config.ts)

## 📚 Tech Stack & Rationale

- **React 18** - Modern UI framework with concurrent features
- **TypeScript** - Type safety and better developer experience
- **TanStack Query** - Automatic polling, intelligent caching, and retry logic
- **TanStack Router** - Type-safe file-based routing with code splitting
- **TanStack Virtual** - Performance optimization for large lists (50+ matches)
- **Tailwind CSS v4** - Modern utility-first CSS with CSS variables
- **date-fns** - Lightweight date formatting (smaller than moment.js)

## ✨ Features

### Core Features
- ✅ Real-time polling (5-second intervals)
- ✅ New match detection with green pulse animation (1 second)
- ✅ Removed match detection with red fade + smooth collapse animation (1 second)
- ✅ Responsive design with Mozzart dark theme

### Advanced Features
- ✅ Multi-select filters (league, sport, status)
- ✅ Real-time search by team name
- ✅ Multiple sorting options (time, league, score)
- ✅ Favorites system with localStorage persistence
- ✅ Virtual scrolling for large datasets (automatically activates at 50+ matches)
- ✅ Serbian localization (UŽIVO, NAJAVA, ZAVRŠENO)
- ✅ Mobile-responsive sidebar with modal overlay

## 🏗️ Project Structure

```
src/
├── api/              # API client with fetch logic
├── components/       # React components (MatchCard, MatchList, Filters, etc.)
├── hooks/            # Custom React hooks (useMatches, useFilters, useFavorites)
├── routes/           # TanStack Router file-based routes
├── types/            # TypeScript type definitions
└── utils/            # Helper functions (match diff calculation)
```
