import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import LipidsOverview from "./LipidsOverview";

const ALT = "Lipid-Lowering Therapies Effects on Lipoprotein(a)";

describe("LipidsOverview Lp(a) chart", () => {
  it("shows the therapies chart inside the Lp(a) card", () => {
    render(
      <MemoryRouter>
        <LipidsOverview />
      </MemoryRouter>,
    );
    const img = screen.getByAltText(ALT);
    expect(img.tagName).toBe("IMG");
    expect(img.getAttribute("src")).toContain("lipid-lowering-therapies-lpa");
    expect(screen.getAllByAltText(ALT)).toHaveLength(1);

    const heading = screen.getByText("Lp(a) — Lipoprotein(a)");
    let card: HTMLElement | null = heading.parentElement;
    while (card && !card.contains(img)) card = card.parentElement;
    expect(card).not.toBeNull();
    expect(card!.contains(heading)).toBe(true);
    // closest shared ancestor must be the Lp(a) card, not the whole page
    expect(card!.querySelectorAll("img")).toHaveLength(1);
  });
});
