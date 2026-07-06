"use client";

import { useQuery } from "@tanstack/react-query";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { PAGE_SIZE } from "@/lib/constants";
import { searchMoviesQueryOptions } from "@/lib/omdb/queries";
import type { MovieSearchParams } from "@/lib/omdb/types";

type SearchResultsProps = {
  params: MovieSearchParams;
};

export function SearchResults({ params }: SearchResultsProps) {
  const { data, isPending, isError, error } = useQuery(searchMoviesQueryOptions(params));

  if (isPending) {
    return (
      <div aria-hidden="true" className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {Array.from({ length: PAGE_SIZE }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton placeholders
          <Skeleton key={i} className="h-64 w-full" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <Alert variant="destructive" role="alert">
        <AlertTitle>Couldn't load results</AlertTitle>
        <AlertDescription>{error.message}</AlertDescription>
      </Alert>
    );
  }

  const totalPages = Math.ceil(data.totalResults / PAGE_SIZE);

  return (
    <div aria-live="polite">
      <span className="sr-only">
        {data.totalResults} results found, page {params.page ?? 1} of {totalPages || 1}.
      </span>
    </div>
  );
}
