# TV Show Dashboard

A responsive Vue 3 application that displays TV shows grouped by genre, sorted by rating, with show detail pages and a fuzzy search feature. Powered by the [TVMaze API](https://www.tvmaze.com/api).

![Vue 3](https://img.shields.io/badge/Vue-3.5-4FC08D?logo=vuedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-3-6E9F18?logo=vitest&logoColor=white)

---

## Features

- **Genre Dashboard** — Shows are grouped into horizontal scrollable rows by genre, sorted by rating (highest first)
- **Show Detail Page** — Full information including poster, summary, cast, network, schedule, and genres
- **Search** — Fuzzy search with debounced input (400 ms) using TVMaze's search endpoint
- **Responsive Design** — Mobile-first dark theme with glassmorphic cards, smooth animations
- **Unit Tests** — 20+ tests covering API service, store logic, and component rendering

---

## Architecture Decisions

| Decision | Why |
|---|---|
| **Vue 3 + Composition API** | Modern, clean syntax; aligns with ABN AMRO's Vue stack |
| **Vite** | Fastest dev server and build tool for Vue 3; native ESM |
| **Vanilla CSS (no Tailwind)** | Full design control, no utility-framework overhead, demonstrates CSS skill |
| **Reactive store (`reactive()`)** | Lightweight alternative to Pinia/Vuex — perfectly sufficient for this scope |
| **Vue Router 4** | Official Vue router for SPA navigation with lazy-loaded routes |
| **Vitest + @vue/test-utils** | Official Vue testing tools, runs inside Vite with zero extra config |
| **No Pinia/Vuex** | App state is simple (show list + search results) — a single reactive object avoids boilerplate |
| **TVMaze Show Index** | Fetches pages 0–2 (~750 shows) to get a good genre spread without excessive API calls |

---

## Project Structure

```
src/
├── main.js                      # App bootstrap + router registration
├── App.vue                      # Root shell: navbar + router-view + footer
├── style.css                    # Global styles (dark theme, CSS vars, Inter font)
├── router/
│   └── index.js                 # Route definitions (Home, ShowDetail, Search)
├── services/
│   └── api.js                   # TVMaze API wrappers (fetch, search, detail)
├── store/
│   └── shows.js                 # Reactive state: genre grouping, sorting, search
├── views/
│   ├── HomeView.vue             # Genre rows dashboard
│   ├── ShowDetailView.vue       # Full show info + cast
│   └── SearchView.vue           # Search results grid
├── components/
│   ├── GenreRow.vue             # Horizontal scrollable row per genre
│   ├── ShowCard.vue             # Poster + title + rating card
│   ├── SearchBar.vue            # Debounced search input
│   └── LoadingSpinner.vue       # CSS spinner
└── __tests__/
    ├── api.test.js
    ├── shows.store.test.js
    ├── ShowCard.test.js
    ├── GenreRow.test.js
    └── SearchBar.test.js
```

---

## Prerequisites

- **Node.js** ≥ 18 (developed with Node 20)
- **npm** ≥ 9

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### 3. Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

---

## Running Tests

```bash
# Run all tests once
npm test

# Run in watch mode (re-runs on file changes)
npm run test:watch
```

---

## API Usage

The app uses these TVMaze endpoints (all CORS-enabled, no auth required):

| Endpoint | Purpose |
|---|---|
| `GET /shows?page=:num` | Show index (250 per page) — used for genre dashboard |
| `GET /search/shows?q=:query` | Fuzzy search by show name |
| `GET /shows/:id?embed=cast` | Show detail with embedded cast list |

Rate limit: ≥ 20 requests per 10 seconds per IP.

---

## Design Choices (UI/UX)

- **Dark theme** with subtle radial gradients for depth
- **Inter font** (Google Fonts) for clean, modern typography
- **Glassmorphic cards** with backdrop blur and semi-transparent backgrounds
- **Hover micro-animations** (scale + shadow) on show cards
- **Sticky navbar** with backdrop blur for persistent navigation
- **Rating badges** with gold accent on each card
- **Genre accent borders** for visual section separation
- **Responsive breakpoints** — layout adapts from desktop rows to mobile-friendly grids

---

## License

This project is for assessment purposes. TV show data is provided by [TVMaze](https://www.tvmaze.com/).
