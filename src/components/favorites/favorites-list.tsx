"use client";

import { EmptyState } from "@/components/search/empty-state";
import { MovieCard } from "@/components/search/movie-card";
import { Skeleton } from "@/components/ui/skeleton";
import { useHydrated } from "@/hooks/use-hydrated";
import { useFavoritesStore } from "@/store/favorites-store";

const GRID_CLASSES = "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5";

export function FavoritesList() {
  const hydrated = useHydrated();
  const favorites = useFavoritesStore((state) => state.favorites);

  if (!hydrated) {
    return (
      <div aria-hidden="true" className={GRID_CLASSES}>
        {Array.from({ length: 4 }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton placeholders
          <div key={i} className="flex flex-col gap-2">
            <Skeleton className="aspect-2/3 w-full rounded-lg" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  const movies = Object.values(favorites);

  if (movies.length === 0) {
    return <EmptyState message="No favorites yet. Tap the heart on any title to save it here." />;
  }

  return (
    <div aria-live="polite" className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        {movies.length} saved {movies.length === 1 ? "title" : "titles"}
      </p>
      <ul className={`${GRID_CLASSES} list-none`}>
        {movies.map((movie) => (
          <li key={movie.imdbID}>
            <MovieCard movie={movie} />
          </li>
        ))}
      </ul>
    </div>
  );
}
