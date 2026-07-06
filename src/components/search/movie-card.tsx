import Link from "next/link";

import type { OmdbSearchResult } from "@/lib/omdb/types";

type MovieCardProps = {
  movie: OmdbSearchResult;
};

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link
      href={`/movie/${movie.imdbID}`}
      className="group block rounded-lg border border-border p-3 outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="sr-only">{movie.Title}</span>
    </Link>
  );
}
