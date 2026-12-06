import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { rankClinicalTopics } from "@/components/GlobalMedSearch";
import { SEARCH_ITEMS } from "@/components/CommandPalette/CommandPalette";
import LipidsOverview from "./LipidsOverview";
import {
  CORONARY_CALCIUM_SCORING_ALT,
  CORONARY_CALCIUM_SCORING_HEADING,
  CORONARY_CALCIUM_SCORING_ID,
  CORONARY_CALCIUM_SCORING_SEARCH,
} from "./coronaryCalciumScoring";

describe("coronary calcium scoring figure", () => {
  it("places the zoomable figure under the heading in the existing CAC section", () => {
    render(
      <MemoryRouter>
        <LipidsOverview />
      </MemoryRouter>,
    );

    const section = document.getElementById(CORONARY_CALCIUM_SCORING_ID);
    expect(section).not.toBeNull();
    const heading = within(section as HTMLElement).getByRole("heading", {
      name: CORONARY_CALCIUM_SCORING_HEADING,
    });
    const img = within(section as HTMLElement).getByRole("img", { name: CORONARY_CALCIUM_SCORING_ALT });
    expect(img).toHaveAttribute("src", expect.stringContaining("ccta-calcium-scoring"));
    expect(screen.getByRole("button", { name: `Zoom: ${CORONARY_CALCIUM_SCORING_ALT}` })).toBeInTheDocument();
    expect(heading.compareDocumentPosition(img) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(section as HTMLElement).getByText("Subclinical Atherosclerosis — CAC Score Management")).toBeInTheDocument();
  });

  it("indexes the figure in search and the command palette", () => {
    const hits = rankClinicalTopics("coronary calcium scoring");
    expect(hits[0]?.id).toBe(CORONARY_CALCIUM_SCORING_SEARCH.id);
    expect(hits[0]?.path).toBe(CORONARY_CALCIUM_SCORING_SEARCH.path);

    const palette = SEARCH_ITEMS.find((item) => item.id === CORONARY_CALCIUM_SCORING_SEARCH.id);
    expect(palette?.path).toBe("/lipids/overview#coronary-calcium-scoring");
    expect(palette?.label).toBe(CORONARY_CALCIUM_SCORING_HEADING);
  });
});
