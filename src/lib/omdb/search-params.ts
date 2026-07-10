import { isMovieType } from "@/lib/constants";
import type { MovieSearchParams } from "@/lib/omdb/types";

export type RawSearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function parseMovieSearchParams(raw: RawSearchParams): MovieSearchParams | null {
  const query = firstValue(raw.q)?.trim();
  if (!query) {
    return null;
  }

  const type = firstValue(raw.type);
  const year = firstValue(raw.year);
  const page = firstValue(raw.page);

  return {
    query,
    type: isMovieType(type) ? type : undefined,
    year: year || undefined,
    page: page ? Number(page) : 1,
  };
}
