import type { Metadata } from "next";

import { FavoritesList } from "@/components/favorites/favorites-list";

export const metadata: Metadata = {
  title: "Favorites",
  robots: { index: false, follow: true },
};

export default function FavoritesPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Favorites</h1>
      <FavoritesList />
    </div>
  );
}
