"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useUpdateSearchParams } from "@/hooks/use-search-params";
import { MAX_YEAR, MIN_YEAR, MOVIE_TYPES } from "@/lib/constants";

function isValidYear(value: string): boolean {
  if (!/^\d{4}$/.test(value)) {
    return false;
  }
  const numeric = Number(value);
  return numeric >= MIN_YEAR && numeric <= MAX_YEAR;
}

export function Filters() {
  const searchParams = useSearchParams();
  const updateParams = useUpdateSearchParams();

  const urlType = searchParams.get("type");
  const typeValue =
    urlType !== null && MOVIE_TYPES.some((type) => type.value === urlType) ? urlType : "all";

  const urlYear = searchParams.get("year") ?? "";
  const [year, setYear] = useState(urlYear);

  useEffect(() => {
    setYear(urlYear);
  }, [urlYear]);

  function handleTypeChange(value: string) {
    updateParams({ type: value === "all" ? null : value, page: null });
  }

  function handleYearChange(event: React.ChangeEvent<HTMLInputElement>) {
    const next = event.target.value.replace(/\D/g, "").slice(0, 4);
    setYear(next);
    if (next === "") {
      updateParams({ year: null, page: null });
    } else if (isValidYear(next)) {
      updateParams({ year: next, page: null });
    }
  }

  function handleYearBlur() {
    if (year !== "" && !isValidYear(year)) {
      setYear(urlYear);
    }
  }

  return (
    <fieldset>
      <legend className="sr-only">Filters</legend>
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="filter-type">Type</Label>
          <Select value={typeValue} onValueChange={handleTypeChange}>
            <SelectTrigger id="filter-type" className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              {MOVIE_TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="filter-year">Year</Label>
          <Input
            id="filter-year"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={4}
            placeholder="e.g. 1994"
            className="w-28"
            value={year}
            onChange={handleYearChange}
            onBlur={handleYearBlur}
          />
        </div>
      </div>
    </fieldset>
  );
}
