"use client";

import { Heart } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";
import { type FavoriteMovie, useFavoritesStore } from "@/store/favorites-store";

type FavoriteToggleProps = {
  movie: FavoriteMovie;
  className?: string;
};

export function FavoriteToggle({ movie, className }: FavoriteToggleProps) {
  const hydrated = useHydrated();
  const isFavorite = useFavoritesStore((state) => state.isFavorite(movie.imdbID));
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  const active = hydrated && isFavorite;

  function handleClick() {
    const adding = !useFavoritesStore.getState().isFavorite(movie.imdbID);
    toggleFavorite(movie);
    toast(
      adding ? `Added "${movie.Title}" to favorites` : `Removed "${movie.Title}" from favorites`,
    );
  }

  return (
    <Button
      type="button"
      variant="secondary"
      size="icon-sm"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={
        active ? `Remove ${movie.Title} from favorites` : `Add ${movie.Title} to favorites`
      }
      className={cn("rounded-full", className)}
    >
      <Heart aria-hidden="true" className={cn(active && "fill-primary text-primary")} />
    </Button>
  );
}
