"use client";

import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { Filters, isValidYear } from "@/components/search/filters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUpdateSearchParams } from "@/hooks/use-search-params";
import { ALL_TYPES, isMovieType } from "@/lib/constants";

function normalizeType(value: string | null): string {
  return isMovieType(value) ? value : ALL_TYPES;
}

export function SearchForm() {
  const searchParams = useSearchParams();
  const updateParams = useUpdateSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const urlType = searchParams.get("type");
  const urlYear = searchParams.get("year") ?? "";
  const [value, setValue] = useState(urlQuery);
  const [type, setType] = useState(() => normalizeType(urlType));
  const [year, setYear] = useState(urlYear);

  useEffect(() => {
    setValue(urlQuery);
    setType(normalizeType(urlType));
    setYear(urlYear);
  }, [urlQuery, urlType, urlYear]);

  const canSearch = value.trim().length > 0;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) {
      return;
    }
    updateParams({
      q: trimmed,
      type: type === ALL_TYPES ? null : type,
      year: isValidYear(year) ? year : null,
      page: null,
    });
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Search movies" className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-1 flex-col gap-1.5">
          <Label htmlFor="search-query" className="sr-only">
            Search movies or series
          </Label>
          <Input
            id="search-query"
            name="q"
            type="search"
            autoComplete="off"
            placeholder="Search movies or series..."
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
        </div>
        <Button type="submit" disabled={!canSearch}>
          <Search aria-hidden="true" data-icon="inline-start" />
          Search
        </Button>
      </div>
      <Filters
        disabled={!canSearch}
        type={type}
        onTypeChange={setType}
        year={year}
        onYearChange={setYear}
      />
    </form>
  );
}
