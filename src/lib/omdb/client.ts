import "server-only";

import { env } from "@/lib/env";
import {
  type MovieSearchParams,
  type OmdbMovieDetails,
  type OmdbSearchResult,
  omdbMovieDetailsResponseSchema,
  omdbSearchResponseSchema,
} from "@/lib/omdb/types";

const OMDB_BASE_URL = "https://www.omdbapi.com/";

export class OmdbError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "OmdbError";
  }
}

async function omdbFetch(params: Record<string, string>): Promise<unknown> {
  const url = new URL(OMDB_BASE_URL);
  url.searchParams.set("apikey", env.OMDB_API_KEY);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  let response: Response;
  try {
    response = await fetch(url, { next: { revalidate: 3600 } });
  } catch {
    throw new OmdbError("Could not reach OMDb. Check your connection and try again.");
  }

  if (!response.ok) {
    throw new OmdbError(`OMDb request failed with status ${response.status}.`);
  }

  return response.json();
}

export async function searchMovies({
  query,
  type,
  year,
  page = 1,
}: MovieSearchParams): Promise<{ results: OmdbSearchResult[]; totalResults: number }> {
  const raw = await omdbFetch({
    s: query,
    page: String(page),
    ...(type ? { type } : {}),
    ...(year ? { y: year } : {}),
  });

  const parsed = omdbSearchResponseSchema.safeParse(raw);
  if (!parsed.success) {
    throw new OmdbError("Unexpected response shape from OMDb search.");
  }

  if (parsed.data.Response === "False") {
    throw new OmdbError(parsed.data.Error);
  }

  return {
    results: parsed.data.Search,
    totalResults: Number.parseInt(parsed.data.totalResults, 10),
  };
}

export async function getMovieById(imdbId: string): Promise<OmdbMovieDetails> {
  const raw = await omdbFetch({ i: imdbId, plot: "full" });

  const parsed = omdbMovieDetailsResponseSchema.safeParse(raw);
  if (!parsed.success) {
    throw new OmdbError("Unexpected response shape from OMDb movie details.");
  }

  if (parsed.data.Response === "False") {
    throw new OmdbError(parsed.data.Error);
  }

  return parsed.data;
}
