"use client";

import type { FavoriteMovie } from "@/store/favorites-store";

type FavoriteToggleProps = {
  movie: FavoriteMovie;
};

export function FavoriteToggle({ movie }: FavoriteToggleProps) {
  return (
    <button type="button" aria-pressed="false" aria-label={`Add ${movie.Title} to favorites`}>
      <span className="sr-only">Favorite</span>
    </button>
  );
}
