"use client";

import { useQuery } from "@tanstack/react-query";

import { EmptyState } from "@/components/search/empty-state";
import { MovieCard } from "@/components/search/movie-card";
import { PaginationControls } from "@/components/search/pagination-controls";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { MAX_PAGES, PAGE_SIZE } from "@/lib/constants";
import { searchMoviesQueryOptions } from "@/lib/omdb/queries";
import type { MovieSearchParams } from "@/lib/omdb/types";

const GRID_CLASSES = "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5";

type SearchResultsProps = {
  params: MovieSearchParams;
};

export function SearchResults({ params }: SearchResultsProps) {
  const { data, isPending, isError, error } = useQuery(searchMoviesQueryOptions(params));

  if (isPending) {
    return (
      <div aria-hidden="true" className={GRID_CLASSES}>
        {Array.from({ length: PAGE_SIZE }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton placeholders
          <div key={i} className="flex flex-col gap-2">
            <Skeleton className="aspect-2/3 w-full rounded-lg" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    if (error.message === "Too many results.") {
      return <EmptyState message="Too many results. Try a more specific search term." />;
    }
    return (
      <Alert variant="destructive" role="alert">
        <AlertTitle>Couldn't load results</AlertTitle>
        <AlertDescription>{error.message}</AlertDescription>
      </Alert>
    );
  }

  if (data.totalResults === 0) {
    return <EmptyState message={`No results found for "${params.query}".`} />;
  }

  const currentPage = params.page ?? 1;
  const totalPages = Math.min(Math.ceil(data.totalResults / PAGE_SIZE), MAX_PAGES);

  return (
    <div className="flex flex-col gap-6">
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {data.totalResults.toLocaleString("en-US")} results for "{params.query}" — page{" "}
        {currentPage} of {totalPages}
      </p>
      <ul className={`${GRID_CLASSES} list-none`}>
        {data.results.map((movie) => (
          <li key={movie.imdbID}>
            <MovieCard movie={movie} />
          </li>
        ))}
      </ul>
      <PaginationControls currentPage={currentPage} totalPages={totalPages} />
    </div>
  );
}
