import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import BetaBlockerHfrefComparison from "./BetaBlockerHfrefComparison";

describe("BetaBlockerHfrefComparison", () => {
  it("shows the supplied figure, key-agent comparison and HFrEF pearls", () => {
    render(<BetaBlockerHfrefComparison />);

    expect(screen.getByRole("heading", { name: /Beta-blockers in HFrEF/i })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Practical comparison of carvedilol/i })).toHaveAttribute(
      "src",
      expect.stringContaining("beta-blocker-hfref-comparison"),
    );
    expect(screen.getAllByText("Carvedilol")).toHaveLength(2);
    expect(screen.getAllByText("Bisoprolol")).toHaveLength(2);
    expect(screen.getAllByText("Metoprolol succinate (ER)")).toHaveLength(2);
    expect(screen.getByText(/Not all beta-blockers are interchangeable/i)).toBeInTheDocument();
    expect(screen.getByText(/not to uncomplicated hypertension alone/i)).toBeInTheDocument();
  });
});
