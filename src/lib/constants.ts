export const PAGE_SIZE = 10;

export const MAX_PAGES = 100;

export const MOVIE_TYPES = [
  { value: "movie", label: "Movie" },
  { value: "series", label: "Series" },
  { value: "episode", label: "Episode" },
] as const;

export type MovieType = (typeof MOVIE_TYPES)[number]["value"];

export const MIN_YEAR = 1888;
export const MAX_YEAR = new Date().getFullYear() + 1;

export const SITE_NAME = "IMDb Search";
export const SITE_DESCRIPTION = "Search movies, series, and episodes powered by the OMDb API.";
