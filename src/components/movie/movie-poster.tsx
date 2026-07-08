import { Film } from "lucide-react";
import Image from "next/image";

import { cn } from "@/lib/utils";

type MoviePosterProps = {
  poster: string;
  title: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function MoviePoster({
  poster,
  title,
  sizes,
  priority = false,
  className,
}: MoviePosterProps) {
  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      {poster !== "N/A" ? (
        <Image
          src={poster}
          alt={`${title} poster`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={`No poster available for ${title}`}
          className="flex h-full w-full items-center justify-center"
        >
          <Film aria-hidden="true" className="size-10 text-muted-foreground" />
        </div>
      )}
    </div>
  );
}
