import { describe, expect, it } from "vitest";

import { omdbMovieDetailsResponseSchema, omdbSearchResponseSchema } from "@/lib/omdb/types";

describe("omdbSearchResponseSchema", () => {
  it("parses a successful search response", () => {
    const result = omdbSearchResponseSchema.safeParse({
      Response: "True",
      Search: [
        { Title: "The Matrix", Year: "1999", imdbID: "tt0133093", Type: "movie", Poster: "N/A" },
      ],
      totalResults: "1",
    });

    expect(result.success).toBe(true);
  });

  it("parses OMDb's error shape, which arrives as HTTP 200 with Response: 'False'", () => {
    const result = omdbSearchResponseSchema.safeParse({
      Response: "False",
      Error: "Movie not found!",
    });

    expect(result.success).toBe(true);
    if (result.success && result.data.Response === "False") {
      expect(result.data.Error).toBe("Movie not found!");
    }
  });

  it("rejects a shape that matches neither the success nor the error branch", () => {
    const result = omdbSearchResponseSchema.safeParse({ nonsense: true });
    expect(result.success).toBe(false);
  });
});

describe("omdbMovieDetailsResponseSchema", () => {
  it("parses OMDb's error shape for an invalid imdbID", () => {
    const result = omdbMovieDetailsResponseSchema.safeParse({
      Response: "False",
      Error: "Incorrect IMDb ID.",
    });

    expect(result.success).toBe(true);
  });
});
