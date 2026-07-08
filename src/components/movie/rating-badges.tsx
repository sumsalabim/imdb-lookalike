import { Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { OmdbMovieDetails } from "@/lib/omdb/types";

const SOURCE_LABELS: Record<string, string> = {
  "Internet Movie Database": "IMDb",
  "Rotten Tomatoes": "Rotten Tomatoes",
  Metacritic: "Metacritic",
};

type RatingBadgesProps = {
  ratings: OmdbMovieDetails["Ratings"];
};

export function RatingBadges({ ratings }: RatingBadgesProps) {
  if (ratings.length === 0) {
    return null;
  }

  return (
    <ul aria-label="Ratings" className="flex flex-wrap gap-2">
      {ratings.map((rating) => (
        <li key={rating.Source}>
          <Badge variant="secondary" className="gap-1">
            <Star aria-hidden="true" className="fill-primary text-primary" />
            <span>{SOURCE_LABELS[rating.Source] ?? rating.Source}</span>
            <span className="font-semibold">{rating.Value}</span>
          </Badge>
        </li>
      ))}
    </ul>
  );
}
