"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "@/components/ui/pagination";

type PaginationControlsProps = {
  currentPage: number;
  totalPages: number;
};

function getPageItems(current: number, total: number): Array<number | "ellipsis"> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const items: Array<number | "ellipsis"> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) {
    items.push("ellipsis");
  }
  for (let page = start; page <= end; page += 1) {
    items.push(page);
  }
  if (end < total - 1) {
    items.push("ellipsis");
  }
  items.push(total);
  return items;
}

export function PaginationControls({ currentPage, totalPages }: PaginationControlsProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) {
    return null;
  }

  function pageHref(page: number): string {
    const next = new URLSearchParams(searchParams.toString());
    if (page <= 1) {
      next.delete("page");
    } else {
      next.set("page", String(page));
    }
    const queryString = next.toString();
    return queryString ? `${pathname}?${queryString}` : pathname;
  }

  return (
    <Pagination aria-label="Search results pages">
      <PaginationContent>
        <PaginationItem>
          {currentPage > 1 ? (
            <Button asChild variant="ghost">
              <Link href={pageHref(currentPage - 1)} aria-label="Go to previous page">
                <ChevronLeftIcon aria-hidden="true" data-icon="inline-start" />
                <span className="hidden sm:block">Previous</span>
              </Link>
            </Button>
          ) : (
            <Button type="button" variant="ghost" disabled>
              <ChevronLeftIcon aria-hidden="true" data-icon="inline-start" />
              <span className="hidden sm:block">Previous</span>
            </Button>
          )}
        </PaginationItem>
        {getPageItems(currentPage, totalPages).map((item, index) =>
          item === "ellipsis" ? (
            // biome-ignore lint/suspicious/noArrayIndexKey: ellipsis positions are stable per render
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={item}>
              <Button asChild variant={item === currentPage ? "outline" : "ghost"} size="icon">
                <Link
                  href={pageHref(item)}
                  aria-label={`Page ${item}`}
                  aria-current={item === currentPage ? "page" : undefined}
                >
                  {item}
                </Link>
              </Button>
            </PaginationItem>
          ),
        )}
        <PaginationItem>
          {currentPage < totalPages ? (
            <Button asChild variant="ghost">
              <Link href={pageHref(currentPage + 1)} aria-label="Go to next page">
                <span className="hidden sm:block">Next</span>
                <ChevronRightIcon aria-hidden="true" data-icon="inline-end" />
              </Link>
            </Button>
          ) : (
            <Button type="button" variant="ghost" disabled>
              <span className="hidden sm:block">Next</span>
              <ChevronRightIcon aria-hidden="true" data-icon="inline-end" />
            </Button>
          )}
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
