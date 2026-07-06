import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import type { Metadata } from "next";

import { MovieDetails } from "@/components/movie/movie-details";
import { getQueryClient } from "@/lib/get-query-client";
import { getMovieById, OmdbError } from "@/lib/omdb/client";
import { movieQueryKeys } from "@/lib/omdb/queries";

type MoviePageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: MoviePageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const movie = await getMovieById(id);
    return {
      title: movie.Title,
      description: movie.Plot !== "N/A" ? movie.Plot : undefined,
      openGraph: {
        title: movie.Title,
        description: movie.Plot !== "N/A" ? movie.Plot : undefined,
        images: movie.Poster !== "N/A" ? [movie.Poster] : undefined,
      },
    };
  } catch (error) {
    return { title: error instanceof OmdbError ? "Title not found" : "Error" };
  }
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: movieQueryKeys.detail(id),
    queryFn: () => getMovieById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <MovieDetails imdbId={id} />
    </HydrationBoundary>
  );
}
