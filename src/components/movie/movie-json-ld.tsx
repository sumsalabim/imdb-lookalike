import type { OmdbMovieDetails } from "@/lib/omdb/types";

function splitList(value: string): string[] {
  return value
    .split(",")
    .map((entry) => entry.trim())
    .filter((entry) => entry && entry !== "N/A");
}

export function MovieJsonLd({ movie }: { movie: OmdbMovieDetails }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Movie",
    name: movie.Title,
    ...(movie.Poster !== "N/A" && { image: movie.Poster }),
    description: movie.Plot !== "N/A" ? movie.Plot : undefined,
    datePublished: movie.Year,
    genre: splitList(movie.Genre),
    director: splitList(movie.Director).map((name) => ({ "@type": "Person", name })),
    actor: splitList(movie.Actors).map((name) => ({ "@type": "Person", name })),
    ...(movie.imdbRating !== "N/A" && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: movie.imdbRating,
        bestRating: "10",
        ratingCount: movie.imdbVotes.replace(/,/g, "") || undefined,
      },
    }),
  };

  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires raw script content; escaped below.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
