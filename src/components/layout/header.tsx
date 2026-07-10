import Link from "next/link";

import { SITE_NAME } from "@/lib/constants";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/75">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4"
      >
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md text-lg font-bold tracking-tight text-foreground transition-colors outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="rounded-sm bg-primary px-1.5 py-0.5 text-sm font-black text-primary-foreground">
            IMDb
          </span>
          <span className="hidden sm:inline">{SITE_NAME}</span>
        </Link>

        <Link
          href="/favorites"
          className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
        >
          Favorites
        </Link>
      </nav>
    </header>
  );
}
