import { SearchX } from "lucide-react";

export function EmptyState({ message = "No results found." }: { message?: string }) {
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-border py-16 text-center text-muted-foreground"
    >
      <SearchX aria-hidden="true" className="size-8" />
      <p>{message}</p>
    </div>
  );
}
