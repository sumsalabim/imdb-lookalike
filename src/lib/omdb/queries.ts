import { queryOptions } from "@tanstack/react-query";

import type { MovieSearchParams, OmdbMovieDetails, OmdbSearchResult } from "@/lib/omdb/types";

export const movieQueryKeys = {
  all: ["movies"] as const,
  search: (params: MovieSearchParams) => [...movieQueryKeys.all, "search", params] as const,
  detail: (imdbId: string) => [...movieQueryKeys.all, "detail", imdbId] as const,
};

type SearchApiResponse = {
  results: OmdbSearchResult[];
  totalResults: number;
};

type ApiErrorBody = {
  error: string;
};

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  const body = (await response.json()) as T | ApiErrorBody;

  if (!response.ok) {
    throw new Error((body as ApiErrorBody).error ?? "Request failed.");
  }

  return body as T;
}

function buildSearchUrl({ query, type, year, page = 1 }: MovieSearchParams): string {
  const searchParams = new URLSearchParams({ q: query, page: String(page) });
  if (type) searchParams.set("type", type);
  if (year) searchParams.set("year", year);
  return `/api/search?${searchParams.toString()}`;
}

export function searchMoviesQueryOptions(params: MovieSearchParams) {
  return queryOptions({
    queryKey: movieQueryKeys.search(params),
    queryFn: () => fetchJson<SearchApiResponse>(buildSearchUrl(params)),
  });
}

export function movieDetailsQueryOptions(imdbId: string) {
  return queryOptions({
    queryKey: movieQueryKeys.detail(imdbId),
    queryFn: () => fetchJson<OmdbMovieDetails>(`/api/movie/${imdbId}`),
  });
}
