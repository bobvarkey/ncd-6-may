import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { rankClinicalTopics } from "@/components/GlobalMedSearch";
import { SEARCH_ITEMS } from "@/components/CommandPalette/CommandPalette";
import HypertensionTreatment from "./HypertensionTreatment";
import {
  RESISTANT_HTN_STEPWISE_ALT,
  RESISTANT_HTN_STEPWISE_HEADING,
  RESISTANT_HTN_STEPWISE_ID,
  RESISTANT_HTN_STEPWISE_SEARCH,
} from "./resistantHtnStepwise";
import {
  RESISTANT_HTN_ADD_ON_ALT,
  RESISTANT_HTN_ADD_ON_HEADING,
  RESISTANT_HTN_ADD_ON_ID,
  RESISTANT_HTN_ADD_ON_SEARCH,
} from "./resistantHtnAddOn";

describe("resistant hypertension stepwise figure", () => {
  it("places the zoomable figure under the heading, directly under the TAMP-DCMI figure", () => {
    render(
      <MemoryRouter>
        <HypertensionTreatment />
      </MemoryRouter>,
    );

    const tamp = document.getElementById("htn-section-tamp-dcmi");
    expect(tamp).not.toBeNull();
    const heading = within(tamp as HTMLElement).getByRole("heading", {
      name: RESISTANT_HTN_STEPWISE_HEADING,
    });
    const img = within(tamp as HTMLElement).getByRole("img", { name: RESISTANT_HTN_STEPWISE_ALT });
    expect(img).toHaveAttribute("src", expect.stringContaining("resistant-htn-stepwise"));
    expect(screen.getByRole("button", { name: `Zoom: ${RESISTANT_HTN_STEPWISE_ALT}` })).toBeInTheDocument();

    const tampLink = within(tamp as HTMLElement).getByRole("link", {
      name: /View TAMP-DCMI Resistant HTN Guide/i,
    });
    const position = tampLink.compareDocumentPosition(heading);
    expect(position & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(heading.compareDocumentPosition(img) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(document.getElementById(RESISTANT_HTN_STEPWISE_ID)).toBeTruthy();
  });

  it("places the add-on algorithm figure directly after the stepwise therapy figure", () => {
    render(
      <MemoryRouter>
        <HypertensionTreatment />
      </MemoryRouter>,
    );

    const tamp = document.getElementById("htn-section-tamp-dcmi");
    expect(tamp).not.toBeNull();
    const stepwise = within(tamp as HTMLElement).getByRole("img", { name: RESISTANT_HTN_STEPWISE_ALT });
    const heading = within(tamp as HTMLElement).getByRole("heading", {
      name: RESISTANT_HTN_ADD_ON_HEADING,
    });
    const img = within(tamp as HTMLElement).getByRole("img", { name: RESISTANT_HTN_ADD_ON_ALT });
    expect(img).toHaveAttribute("src", expect.stringContaining("resistant-htn-add-on-algorithm"));
    expect(screen.getByRole("button", { name: `Zoom: ${RESISTANT_HTN_ADD_ON_ALT}` })).toBeInTheDocument();
    expect(stepwise.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(heading.compareDocumentPosition(img) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(document.getElementById(RESISTANT_HTN_ADD_ON_ID)).toBeTruthy();
  });

  it("indexes the figure in search and the command palette", () => {
    const hits = rankClinicalTopics("resistant hypertension");
    expect(hits[0]?.id).toBe(RESISTANT_HTN_STEPWISE_SEARCH.id);
    expect(hits[0]?.path).toBe(RESISTANT_HTN_STEPWISE_SEARCH.path);

    const palette = SEARCH_ITEMS.find((item) => item.id === RESISTANT_HTN_STEPWISE_SEARCH.id);
    expect(palette?.path).toBe("/hypertension/treatment#resistant-htn-stepwise");
    expect(palette?.label).toBe(RESISTANT_HTN_STEPWISE_HEADING);
  });

  it("indexes the add-on algorithm in search and the command palette", () => {
    const hits = rankClinicalTopics("add-on drug selection");
    expect(hits[0]?.id).toBe(RESISTANT_HTN_ADD_ON_SEARCH.id);
    expect(hits[0]?.path).toBe(RESISTANT_HTN_ADD_ON_SEARCH.path);

    const palette = SEARCH_ITEMS.find((item) => item.id === RESISTANT_HTN_ADD_ON_SEARCH.id);
    expect(palette?.path).toBe("/hypertension/treatment#resistant-htn-add-on-algorithm");
    expect(palette?.label).toBe(RESISTANT_HTN_ADD_ON_HEADING);
  });
});
