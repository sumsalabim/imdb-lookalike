import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { OmdbSearchResult } from "@/lib/omdb/types";

export type FavoriteMovie = Pick<OmdbSearchResult, "imdbID" | "Title" | "Year" | "Type" | "Poster">;

type FavoritesState = {
  favorites: Record<string, FavoriteMovie>;
  addFavorite: (movie: FavoriteMovie) => void;
  removeFavorite: (imdbId: string) => void;
  toggleFavorite: (movie: FavoriteMovie) => void;
  isFavorite: (imdbId: string) => boolean;
};

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: {},

      addFavorite: (movie) =>
        set((state) => ({
          favorites: { ...state.favorites, [movie.imdbID]: movie },
        })),

      removeFavorite: (imdbId) =>
        set((state) => {
          const next = { ...state.favorites };
          delete next[imdbId];
          return { favorites: next };
        }),

      toggleFavorite: (movie) => {
        if (get().favorites[movie.imdbID]) {
          get().removeFavorite(movie.imdbID);
        } else {
          get().addFavorite(movie);
        }
      },

      isFavorite: (imdbId) => Boolean(get().favorites[imdbId]),
    }),
    {
      name: "imdb-favorites",
      partialize: (state) => ({ favorites: state.favorites }),
    },
  ),
);
