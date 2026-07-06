import type { OmdbMovieDetails } from "@/lib/omdb/types";

type RatingBadgesProps = {
  ratings: OmdbMovieDetails["Ratings"];
};

export function RatingBadges({ ratings }: RatingBadgesProps) {
  return (
    <ul aria-label="Ratings" className="flex flex-wrap gap-2">
      {ratings.map((rating) => (
        <li key={rating.Source} className="sr-only">
          {rating.Source}: {rating.Value}
        </li>
      ))}
    </ul>
  );
}
