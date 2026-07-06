import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { Metadata } from "next";

import { SearchForm } from "@/components/search/search-form";
import { SearchResults } from "@/components/search/search-results";
import { getQueryClient } from "@/lib/get-query-client";
import { searchMovies } from "@/lib/omdb/client";
import { movieQueryKeys } from "@/lib/omdb/queries";
import { parseMovieSearchParams, type RawSearchParams } from "@/lib/omdb/search-params";

type HomePageProps = {
  searchParams: Promise<RawSearchParams>;
};

export async function generateMetadata({ searchParams }: HomePageProps): Promise<Metadata> {
  const params = parseMovieSearchParams(await searchParams);
  if (!params) {
    return {};
  }
  return { title: `Results for "${params.query}"` };
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = parseMovieSearchParams(await searchParams);
  const queryClient = getQueryClient();

  if (params) {
    await queryClient.prefetchQuery({
      queryKey: movieQueryKeys.search(params),
      queryFn: () => searchMovies(params),
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Search Movies</h1>

      <SearchForm />

      {params ? (
        <HydrationBoundary state={dehydrate(queryClient)}>
          <SearchResults params={params} />
        </HydrationBoundary>
      ) : (
        <p className="text-muted-foreground">
          Start typing to search for movies, series, or episodes.
        </p>
      )}
    </div>
  );
}
