import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SectionSkeleton, Skeleton } from "./Skeleton";

describe("Skeleton components", () => {
  it("renders base skeleton with shimmer class", () => {
    render(<Skeleton className="h-10 w-20" />);
    const el = screen.getByTestId("ui-skeleton");
    expect(el).toHaveClass("cgr-skeleton");
  });

  it("renders section skeleton with accessible busy state", () => {
    render(<SectionSkeleton title="Portfólio" />);
    const region = screen.getByLabelText("Carregando Portfólio");
    expect(region).toHaveAttribute("aria-busy", "true");
  });
});
