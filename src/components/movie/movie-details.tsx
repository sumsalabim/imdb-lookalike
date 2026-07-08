"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { FavoriteToggle } from "@/components/favorites/favorite-toggle";
import { MovieJsonLd } from "@/components/movie/movie-json-ld";
import { MoviePoster } from "@/components/movie/movie-poster";
import { RatingBadges } from "@/components/movie/rating-badges";
import { EmptyState } from "@/components/search/empty-state";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { movieDetailsQueryOptions } from "@/lib/omdb/queries";

const NOT_FOUND_MESSAGES = new Set([
  "Movie not found!",
  "Incorrect IMDb ID.",
  "Error getting data.",
]);

function DetailRow({ label, value }: { label: string; value?: string }) {
  if (!value || value === "N/A") {
    return null;
  }
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm">{value}</dd>
    </div>
  );
}

export function MovieDetails({ imdbId }: { imdbId: string }) {
  const { data, isPending, isError, error } = useQuery(movieDetailsQueryOptions(imdbId));

  if (isPending) {
    return (
      <div aria-hidden="true" className="grid gap-6 md:grid-cols-[280px_1fr]">
        <Skeleton className="aspect-2/3 w-full max-w-70 rounded-lg md:max-w-none" />
        <div className="flex flex-col gap-4">
          <Skeleton className="h-9 w-2/3" />
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  if (isError) {
    if (NOT_FOUND_MESSAGES.has(error.message)) {
      return <EmptyState message="This title could not be found." />;
    }
    return (
      <Alert variant="destructive" role="alert">
        <AlertTitle>Couldn't load this title</AlertTitle>
        <AlertDescription>{error.message}</AlertDescription>
      </Alert>
    );
  }

  return (
    <article className="flex flex-col gap-6">
      <MovieJsonLd movie={data} />
      <div>
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href="/">
            <ArrowLeft aria-hidden="true" data-icon="inline-start" />
            Back to search
          </Link>
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-[280px_1fr]">
        <MoviePoster
          poster={data.Poster}
          title={data.Title}
          priority
          sizes="(max-width: 768px) 100vw, 280px"
          className="aspect-2/3 w-full max-w-70 rounded-lg md:max-w-none"
        />
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-3xl font-bold">{data.Title}</h1>
            <FavoriteToggle
              movie={{
                imdbID: data.imdbID,
                Title: data.Title,
                Year: data.Year,
                Type: data.Type,
                Poster: data.Poster,
              }}
              className="shrink-0"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span>{data.Year}</span>
            {data.Rated !== "N/A" && <Badge variant="outline">{data.Rated}</Badge>}
            {data.Runtime !== "N/A" && <span>{data.Runtime}</span>}
            <Badge variant="secondary" className="capitalize">
              {data.Type}
            </Badge>
          </div>
          <RatingBadges ratings={data.Ratings} />
          {data.Plot !== "N/A" && <p className="leading-relaxed">{data.Plot}</p>}
          <Separator />
          <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
            <DetailRow label="Genre" value={data.Genre} />
            <DetailRow label="Director" value={data.Director} />
            <DetailRow label="Writer" value={data.Writer} />
            <DetailRow label="Actors" value={data.Actors} />
            <DetailRow label="Language" value={data.Language} />
            <DetailRow label="Country" value={data.Country} />
            <DetailRow label="Awards" value={data.Awards} />
            <DetailRow label="Released" value={data.Released} />
            <DetailRow label="Box office" value={data.BoxOffice} />
          </dl>
        </div>
      </div>
    </article>
  );
}
