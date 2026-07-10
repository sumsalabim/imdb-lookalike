"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ALL_TYPES, MAX_YEAR, MIN_YEAR, MOVIE_TYPES } from "@/lib/constants";

export function isValidYear(value: string): boolean {
  if (!/^\d{4}$/.test(value)) {
    return false;
  }
  const numeric = Number(value);
  return numeric >= MIN_YEAR && numeric <= MAX_YEAR;
}

type FiltersProps = {
  disabled: boolean;
  type: string;
  onTypeChange: (value: string) => void;
  year: string;
  onYearChange: (value: string) => void;
};

export function Filters({ disabled, type, onTypeChange, year, onYearChange }: FiltersProps) {
  function handleYearChange(event: React.ChangeEvent<HTMLInputElement>) {
    onYearChange(event.target.value.replace(/\D/g, "").slice(0, 4));
  }

  function handleYearBlur() {
    if (year !== "" && !isValidYear(year)) {
      onYearChange("");
    }
  }

  return (
    <fieldset disabled={disabled}>
      <legend className="sr-only">Filters</legend>
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="filter-type">Type</Label>
          <Select value={type} onValueChange={onTypeChange}>
            <SelectTrigger id="filter-type" className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_TYPES}>All types</SelectItem>
              {MOVIE_TYPES.map((movieType) => (
                <SelectItem key={movieType.value} value={movieType.value}>
                  {movieType.label}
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
