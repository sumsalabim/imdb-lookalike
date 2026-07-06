import { NextResponse } from "next/server";

import { getMovieById, OmdbError } from "@/lib/omdb/client";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  try {
    const data = await getMovieById(id);
    return NextResponse.json(data);
  } catch (error) {
    if (error instanceof OmdbError) {
      const notFound =
        error.message === "Incorrect IMDb ID." || error.message === "Movie not found!";
      return NextResponse.json({ error: error.message }, { status: notFound ? 404 : 502 });
    }
    return NextResponse.json({ error: "Unexpected server error." }, { status: 500 });
  }
}
