import { beforeEach, describe, expect, it } from "vitest";

import { useFavoritesStore } from "@/store/favorites-store";

const movie = {
  imdbID: "tt0133093",
  Title: "The Matrix",
  Year: "1999",
  Type: "movie" as const,
  Poster: "https://example.com/poster.jpg",
};

beforeEach(() => {
  useFavoritesStore.setState({ favorites: {} });
  localStorage.clear();
});

describe("useFavoritesStore", () => {
  it("adds a favorite", () => {
    useFavoritesStore.getState().addFavorite(movie);
    expect(useFavoritesStore.getState().isFavorite(movie.imdbID)).toBe(true);
  });

  it("removes a favorite", () => {
    useFavoritesStore.getState().addFavorite(movie);
    useFavoritesStore.getState().removeFavorite(movie.imdbID);
    expect(useFavoritesStore.getState().isFavorite(movie.imdbID)).toBe(false);
  });

  it("toggles a favorite on and off", () => {
    useFavoritesStore.getState().toggleFavorite(movie);
    expect(useFavoritesStore.getState().isFavorite(movie.imdbID)).toBe(true);

    useFavoritesStore.getState().toggleFavorite(movie);
    expect(useFavoritesStore.getState().isFavorite(movie.imdbID)).toBe(false);
  });

  it("persists favorites to localStorage so they survive a refresh", () => {
    useFavoritesStore.getState().addFavorite(movie);

    const stored = JSON.parse(localStorage.getItem("imdb-favorites") ?? "{}");
    expect(stored.state.favorites[movie.imdbID]).toEqual(movie);
  });
});
