"use client";

type PaginationControlsProps = {
  currentPage: number;
  totalPages: number;
};

export function PaginationControls({ currentPage, totalPages }: PaginationControlsProps) {
  return (
    <nav aria-label="Search results pages" className="flex justify-center">
      <span className="sr-only">
        Page {currentPage} of {totalPages}
      </span>
    </nav>
  );
}
