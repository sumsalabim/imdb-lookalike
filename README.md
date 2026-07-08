# IMDb Search

A movie, series, and episode search application built on the [OMDb API](https://www.omdbapi.com/). Search titles, filter by release year and type, browse paginated results, view full details, and keep a persistent list of favorites.

## Features

- URL-driven search with type and year filters and numbered pagination — every result page is shareable and indexable
- Movie details view with ratings, full metadata, and `schema.org/Movie` structured data (JSON-LD)
- Favorites persisted to `localStorage` with an SSR-safe hydration pattern
- Server-side data prefetching with TanStack Query hydration — full HTML on first load, live client cache afterwards
- Layered API error handling: typed errors, HTTP mapping in route handlers, per-segment error boundaries, and user-friendly empty states
- Responsive layout from mobile to desktop
- Accessible UI: skip link, form labels, `aria-live` result announcements, `aria-pressed` favorite toggles, `aria-current` pagination, single tab stop per result card
- SEO: per-page metadata with Open Graph tags, `robots.txt`, `sitemap.xml`

## Tech stack

| Dependency | Why |
| --- | --- |
| [Next.js 16](https://nextjs.org/) (App Router) | SSR for SEO; React Server Components and route handlers keep the OMDb API key server-only |
| [React 19](https://react.dev/) + TypeScript | UI and end-to-end type safety |
| [Tailwind CSS 4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) | Themed, accessible component primitives owned in the repo (built on Radix) |
| [TanStack Query 5](https://tanstack.com/query) | Server prefetch → `HydrationBoundary` → client cache; deduplicated requests |
| [Zustand 5](https://zustand.docs.pmnd.rs/) | Favorites store with `persist` middleware (localStorage) |
| [Zod 4](https://zod.dev/) | Runtime validation of OMDb responses and environment variables |
| [@t3-oss/env-nextjs](https://env.t3.gg/) | Validated, type-safe env with a strict server/client split |
| [Biome](https://biomejs.dev/) | Linting and formatting in one fast tool |
| [Vitest](https://vitest.dev/) + Testing Library | Unit and component tests |

## Getting started

Prerequisites: Node.js 20+ and [pnpm](https://pnpm.io/).

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Configure environment variables:

   ```bash
   cp .env.example .env
   ```

   Set `OMDB_API_KEY` to your key (get a free one at [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)). Optionally set `NEXT_PUBLIC_SITE_URL` for canonical URLs (defaults to `http://localhost:3000`).

3. Run the dev server:

   ```bash
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Check linting and formatting (Biome) |
| `pnpm lint:fix` | Fix linting and formatting issues |
| `pnpm format` | Format all files |
| `pnpm typecheck` | Run the TypeScript compiler without emitting |
| `pnpm test` | Run tests in watch mode |
| `pnpm test:run` | Run tests once |
| `pnpm test:coverage` | Run tests with a coverage report |

## Architecture

```
src/
  app/                 Routes (server components), API route handlers, error/loading boundaries
    api/               Internal proxy to OMDb — the browser never calls OMDb directly
  components/
    ui/                shadcn/ui primitives
    search/ movie/ favorites/ layout/   Domain components grouped by feature
  lib/
    omdb/              OMDb integration: server-only client, Zod schemas, query options, URL param parsing
    env.ts             Validated environment variables
    constants.ts       Domain constants (page size, movie types, year bounds)
  store/               Zustand favorites store
  hooks/               Shared hooks (URL param updates, hydration guard)
  test/                Vitest setup and custom render
```

The URL is the single source of truth for search state (`?q`, `?type`, `?year`, `?page`). Server components parse the params, prefetch from OMDb (validated with Zod, cached for an hour via `revalidate`), and hand the dehydrated cache to client components, which read it through TanStack Query without refetching. The OMDb API key never reaches the browser: client-side navigations fetch through internal route handlers that proxy OMDb server-side. Favorites live in a Zustand store persisted to `localStorage`; a mounted-guard hook (`useHydrated`) keeps the first client render identical to the server HTML to avoid hydration mismatches.

## Testing

```bash
pnpm test:run
```

Current coverage focuses on the highest-density logic: the favorites store (including persistence), the OMDb response schemas (success and error branches), and the empty state component.
