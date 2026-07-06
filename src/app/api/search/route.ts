import { NextResponse } from "next/server";
import type { MovieType } from "@/lib/constants";
import { OmdbError, searchMovies } from "@/lib/omdb/client";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q");

  if (!query) {
    return NextResponse.json({ error: "Missing required 'q' search query." }, { status: 400 });
  }

  const type = searchParams.get("type") as MovieType | null;
  const year = searchParams.get("year");
  const page = Number(searchParams.get("page") ?? "1");

  try {
    const data = await searchMovies({
      query,
      type: type ?? undefined,
      year: year ?? undefined,
      page,
    });
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof OmdbError) {
      if (error.message === "Movie not found!") {
        return NextResponse.json({ results: [], totalResults: 0 });
      }
      return NextResponse.json({ error: error.message }, { status: 502 });
    }
    return NextResponse.json({ error: "Unexpected server error." }, { status: 500 });
  }
}
