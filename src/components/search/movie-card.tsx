import Link from "next/link";

import { FavoriteToggle } from "@/components/favorites/favorite-toggle";
import { MoviePoster } from "@/components/movie/movie-poster";
import { Badge } from "@/components/ui/badge";
import type { OmdbSearchResult } from "@/lib/omdb/types";

type MovieCardProps = {
  movie: OmdbSearchResult;
};

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors focus-within:ring-2 focus-within:ring-ring hover:border-primary/50">
      <MoviePoster
        poster={movie.Poster}
        title={movie.Title}
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        className="aspect-2/3 w-full"
      />
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="line-clamp-2 text-sm font-semibold">
          <Link
            href={`/movie/${movie.imdbID}`}
            className="outline-none after:absolute after:inset-0"
          >
            {movie.Title}
          </Link>
        </h3>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{movie.Year}</span>
          <Badge variant="secondary" className="capitalize">
            {movie.Type}
          </Badge>
        </div>
      </div>
      <div className="absolute top-2 right-2 z-10">
        <FavoriteToggle movie={movie} className="bg-background/80 hover:bg-background" />
      </div>
    </div>
  );
}
