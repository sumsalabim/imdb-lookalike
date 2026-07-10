export const PAGE_SIZE = 10;

export const MAX_PAGES = 100;

export const MOVIE_TYPES = [
  { value: "movie", label: "Movie" },
  { value: "series", label: "Series" },
] as const;

export type MovieType = (typeof MOVIE_TYPES)[number]["value"];

export const ALL_TYPES = "all";

export function isMovieType(value: string | null | undefined): value is MovieType {
  return MOVIE_TYPES.some((type) => type.value === value);
}

export const MIN_YEAR = 1888;
export const MAX_YEAR = new Date().getFullYear() + 1;

export const SITE_NAME = "IMDb Search";
export const SITE_DESCRIPTION = "Search movies or series powered by the OMDb API.";
