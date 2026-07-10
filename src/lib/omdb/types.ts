import { z } from "zod";

import type { MovieType } from "@/lib/constants";

const omdbErrorSchema = z.object({
  Response: z.literal("False"),
  Error: z.string(),
});

const searchResultSchema = z.object({
  Title: z.string(),
  Year: z.string(),
  imdbID: z.string(),
  Type: z.enum(["movie", "series", "episode"]),
  Poster: z.string(),
});

const omdbSearchSuccessSchema = z.object({
  Response: z.literal("True"),
  Search: z.array(searchResultSchema),
  totalResults: z.string(),
});

export const omdbSearchResponseSchema = z.union([omdbSearchSuccessSchema, omdbErrorSchema]);

const ratingSchema = z.object({
  Source: z.string(),
  Value: z.string(),
});

const omdbMovieDetailsSuccessSchema = z.object({
  Response: z.literal("True"),
  imdbID: z.string(),
  Title: z.string(),
  Year: z.string(),
  Rated: z.string(),
  Released: z.string(),
  Runtime: z.string(),
  Genre: z.string(),
  Director: z.string(),
  Writer: z.string(),
  Actors: z.string(),
  Plot: z.string(),
  Language: z.string(),
  Country: z.string(),
  Awards: z.string(),
  Poster: z.string(),
  Ratings: z.array(ratingSchema),
  Metascore: z.string(),
  imdbRating: z.string(),
  imdbVotes: z.string(),
  Type: z.enum(["movie", "series", "episode"]),
  DVD: z.string().optional(),
  BoxOffice: z.string().optional(),
  Production: z.string().optional(),
  Website: z.string().optional(),
});

export const omdbMovieDetailsResponseSchema = z.union([
  omdbMovieDetailsSuccessSchema,
  omdbErrorSchema,
]);

export type OmdbSearchResult = z.infer<typeof searchResultSchema>;
export type OmdbSearchResponse = z.infer<typeof omdbSearchResponseSchema>;
export type OmdbMovieDetails = z.infer<typeof omdbMovieDetailsSuccessSchema>;
export type OmdbMovieDetailsResponse = z.infer<typeof omdbMovieDetailsResponseSchema>;

export type MovieSearchParams = {
  query: string;
  type?: MovieType;
  year?: string;
  page?: number;
};
