import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { rankClinicalTopics } from "@/components/GlobalMedSearch";
import { SEARCH_ITEMS } from "@/components/CommandPalette/CommandPalette";
import Hyponatremia from "./Hyponatremia";
import {
  HYPONATREMIA_ADH_DEPENDENT_ALT,
  HYPONATREMIA_ADH_DEPENDENT_CAPTION,
  HYPONATREMIA_ADH_DEPENDENT_HEADING,
  HYPONATREMIA_ADH_DEPENDENT_ID,
  HYPONATREMIA_ADH_DEPENDENT_SEARCH,
  HYPONATREMIA_OSMOLALITY_VOLUME_ALT,
  HYPONATREMIA_OSMOLALITY_VOLUME_HEADING,
  HYPONATREMIA_OSMOLALITY_VOLUME_ID,
  HYPONATREMIA_OSMOLALITY_VOLUME_SEARCH,
} from "./hyponatremiaFigures";

describe("hyponatremia reference figures", () => {
  it("places both zoomable figures under their headings in the reference block", () => {
    render(
      <MemoryRouter>
        <Hyponatremia />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "Reference figures" })).toBeInTheDocument();

    const osm = document.getElementById(HYPONATREMIA_OSMOLALITY_VOLUME_ID);
    expect(osm).not.toBeNull();
    const osmHeading = within(osm as HTMLElement).getByRole("heading", {
      name: HYPONATREMIA_OSMOLALITY_VOLUME_HEADING,
    });
    const osmImg = within(osm as HTMLElement).getByRole("img", { name: HYPONATREMIA_OSMOLALITY_VOLUME_ALT });
    expect(osmImg).toHaveAttribute("src", expect.stringContaining("hyponatremia-osmolality-volume-algorithm"));
    expect(screen.getByRole("button", { name: `Zoom: ${HYPONATREMIA_OSMOLALITY_VOLUME_ALT}` })).toBeInTheDocument();
    expect(osmHeading.compareDocumentPosition(osmImg) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    const adh = document.getElementById(HYPONATREMIA_ADH_DEPENDENT_ID);
    expect(adh).not.toBeNull();
    const adhHeading = within(adh as HTMLElement).getByRole("heading", {
      name: HYPONATREMIA_ADH_DEPENDENT_HEADING,
    });
    const adhImg = within(adh as HTMLElement).getByRole("img", { name: HYPONATREMIA_ADH_DEPENDENT_ALT });
    expect(adhImg).toHaveAttribute("src", expect.stringContaining("hyponatremia-adh-dependent"));
    expect(screen.getByRole("button", { name: `Zoom: ${HYPONATREMIA_ADH_DEPENDENT_ALT}` })).toBeInTheDocument();
    expect(adhHeading.compareDocumentPosition(adhImg) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(adh as HTMLElement).getByText(HYPONATREMIA_ADH_DEPENDENT_CAPTION)).toBeInTheDocument();

    const step1 = screen.getByRole("heading", { name: "Step 1: Confirm Hypotonic Hyponatremia" });
    expect(osm!.compareDocumentPosition(step1) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("indexes both figures in search and the command palette", () => {
    const osmHits = rankClinicalTopics(HYPONATREMIA_OSMOLALITY_VOLUME_HEADING);
    expect(osmHits[0]?.id).toBe(HYPONATREMIA_OSMOLALITY_VOLUME_SEARCH.id);
    expect(osmHits[0]?.path).toBe("/hyponatremia#hyponatremia-osmolality-volume-algorithm");

    const adhHits = rankClinicalTopics(HYPONATREMIA_ADH_DEPENDENT_HEADING);
    expect(adhHits[0]?.id).toBe(HYPONATREMIA_ADH_DEPENDENT_SEARCH.id);
    expect(adhHits[0]?.path).toBe("/hyponatremia#hyponatremia-adh-dependent");

    const osmPalette = SEARCH_ITEMS.find((item) => item.id === HYPONATREMIA_OSMOLALITY_VOLUME_SEARCH.id);
    expect(osmPalette?.path).toBe(HYPONATREMIA_OSMOLALITY_VOLUME_SEARCH.path);
    expect(osmPalette?.label).toBe(HYPONATREMIA_OSMOLALITY_VOLUME_HEADING);

    const adhPalette = SEARCH_ITEMS.find((item) => item.id === HYPONATREMIA_ADH_DEPENDENT_SEARCH.id);
    expect(adhPalette?.path).toBe(HYPONATREMIA_ADH_DEPENDENT_SEARCH.path);
    expect(adhPalette?.label).toBe(HYPONATREMIA_ADH_DEPENDENT_HEADING);
  });
});
