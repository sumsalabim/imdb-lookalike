"use client";

import { useQuery } from "@tanstack/react-query";
import { MovieJsonLd } from "@/components/movie/movie-json-ld";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { movieDetailsQueryOptions } from "@/lib/omdb/queries";

export function MovieDetails({ imdbId }: { imdbId: string }) {
  const { data, isPending, isError, error } = useQuery(movieDetailsQueryOptions(imdbId));

  if (isPending) {
    return (
      <div aria-hidden="true" className="flex flex-col gap-4">
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (isError) {
    return (
      <Alert variant="destructive" role="alert">
        <AlertTitle>Couldn't load this title</AlertTitle>
        <AlertDescription>{error.message}</AlertDescription>
      </Alert>
    );
  }

  return (
    <article>
      <MovieJsonLd movie={data} />
      <h1 className="text-2xl font-bold">{data.Title}</h1>
    </article>
  );
}
