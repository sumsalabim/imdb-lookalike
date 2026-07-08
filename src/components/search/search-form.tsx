"use client";

import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { Filters } from "@/components/search/filters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUpdateSearchParams } from "@/hooks/use-search-params";

export function SearchForm() {
  const searchParams = useSearchParams();
  const updateParams = useUpdateSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [value, setValue] = useState(urlQuery);

  useEffect(() => {
    setValue(urlQuery);
  }, [urlQuery]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateParams({ q: value.trim() || null, page: null });
  }

  return (
    <div className="flex flex-col gap-4">
      <form
        onSubmit={handleSubmit}
        aria-label="Search movies"
        className="flex flex-col gap-4 sm:flex-row sm:items-end"
      >
        <div className="flex flex-1 flex-col gap-1.5">
          <Label htmlFor="search-query" className="sr-only">
            Search movies, series, and episodes
          </Label>
          <Input
            id="search-query"
            name="q"
            type="search"
            autoComplete="off"
            placeholder="Search movies, series, episodes..."
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
        </div>
        <Button type="submit">
          <Search aria-hidden="true" data-icon="inline-start" />
          Search
        </Button>
      </form>
      <Filters />
    </div>
  );
}
