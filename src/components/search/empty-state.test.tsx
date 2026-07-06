import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EmptyState } from "@/components/search/empty-state";

describe("EmptyState", () => {
  it("renders the default message", () => {
    render(<EmptyState />);
    expect(screen.getByRole("status")).toHaveTextContent("No results found.");
  });

  it("renders a custom message", () => {
    render(<EmptyState message="No favorites yet." />);
    expect(screen.getByRole("status")).toHaveTextContent("No favorites yet.");
  });
});
