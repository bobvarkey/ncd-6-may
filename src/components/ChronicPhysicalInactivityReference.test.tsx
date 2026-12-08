import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { fireEvent } from "@testing-library/react";
import { ClinicalFrailtyScale } from "./ClinicalFrailtyScale";
import { FrailtySection } from "./FrailtySection";
import { CHRONIC_PHYSICAL_INACTIVITY_ID } from "./ChronicPhysicalInactivityReference";
import doc from "@/data/chronic-physical-inactivity.json";
import Geriatrics from "@/pages/Geriatrics";
import FrailtyCalculator from "@/pages/FrailtyCalculator";

afterEach(() => {
  window.history.replaceState({}, "", "/");
});

function expectExpandedReference() {
  const block = document.getElementById(CHRONIC_PHYSICAL_INACTIVITY_ID) as HTMLElement | null;
  expect(block).not.toBeNull();
  const opened = block as HTMLElement;
  // Expanded: no collapsible trigger, content visible straight away.
  expect(opened.querySelector("[aria-expanded]")).toBeNull();
  expect(within(opened).getByText(doc.title)).toBeVisible();
  expect(within(opened).getByText(doc.source)).toBeVisible();
  expect(within(opened).getByText(doc.definitions.physical_inactivity.description)).toBeVisible();
  expect(within(opened).getByText(doc.definitions.sedentary_behavior.description)).toBeVisible();
  expect(within(opened).getByText(doc.proposed_clinical_assessment.scope)).toBeVisible();
  expect(within(opened).getByText(doc.proposed_clinical_assessment.persistent_exposure.documentation)).toBeVisible();
  for (const n of ["150", "75", "<= 1.5", "< 5000 steps/day", "VO₂peak < 20 percentile", "age- and sex-specific norms"]) {
    expect(opened.textContent).toContain(n);
  }
  expectRemovedSectionsAbsent(opened);
}

function expectRemovedSectionsAbsent(block: HTMLElement) {
  const text = (block.textContent ?? "").toLowerCase();
  for (const label of [
    "complementary findings",
    "classification",
    "reported prevalence",
    "biological mechanisms",
    "reported experimental time course",
    "determinants",
  ]) {
    // "classification" also appears inside the kept scope sentence, so check headings only for it.
    if (label === "classification") continue;
    expect(text).not.toContain(label);
  }
  const headings = [...block.querySelectorAll("h3, h4, th")].map((h) => h.textContent?.trim().toLowerCase());
  for (const label of [
    "complementary findings",
    "classification",
    "reported prevalence",
    "biological mechanisms",
    "reported experimental time course",
    "determinants",
  ]) {
    expect(headings).not.toContain(label);
  }
  for (const phrase of [
    "reduced muscle strength",
    "pre-disease state",
    "avoid overmedicalization of population behaviors",
    "Adults worldwide",
    "skeletal muscle roles",
    "Drastic reduction in muscle activity",
    "Dry immersion",
    "urban design that prioritizes car use",
    "avoid stigmatizing patients",
  ]) {
    expect(block.textContent).not.toContain(phrase);
  }
  expect(block.querySelector("table")).toBeNull();
}

function subtab(name: string) {
  const bar = screen.getByTestId("frailty-subtabs");
  return within(bar).getByRole("tab", { name });
}

describe("Chronic Physical Inactivity data", () => {
  it("keeps only the requested keys", () => {
    expect(Object.keys(doc)).toEqual(["title", "source", "definitions", "proposed_clinical_assessment"]);
    expect(Object.keys(doc.definitions)).toEqual(["physical_inactivity", "sedentary_behavior"]);
    expect(Object.keys(doc.proposed_clinical_assessment)).toEqual(["scope", "persistent_exposure", "physical_fitness"]);
    expect(Object.keys(doc.proposed_clinical_assessment.physical_fitness)).toEqual(["proposed_primary_marker"]);
  });
});

describe("Chronic Physical Inactivity reference", () => {
  it("is no longer rendered inside the Clinical Frailty Scale component", () => {
    render(<ClinicalFrailtyScale />);
    expect(document.getElementById(CHRONIC_PHYSICAL_INACTIVITY_ID)).toBeNull();
  });

  it("has its own frailty subtab, shown expanded with the anchor and key numbers", () => {
    render(<FrailtySection />);
    expect(subtab("Frailty Scales")).toHaveAttribute("data-state", "active");
    expect(subtab("Chronic Physical Inactivity")).toHaveAttribute("data-state", "inactive");

    fireEventClick(subtab("Chronic Physical Inactivity"));
    expect(subtab("Chronic Physical Inactivity")).toHaveAttribute("data-state", "active");
    expectExpandedReference();
  });

  it.each([
    "/geriatrics?tab=frailty#chronic-physical-inactivity",
    "/geriatrics#chronic-physical-inactivity",
  ])("opens the geriatrics Frailty Scale tab and the inactivity subtab for %s", (url) => {
    window.history.replaceState({}, "", url);
    render(
      <MemoryRouter initialEntries={[url]}>
        <Geriatrics />
      </MemoryRouter>,
    );
    const outer = screen
      .getAllByRole("tab", { name: /^Frailty Scale$/i })
      .filter((t) => !screen.getByTestId("frailty-subtabs").contains(t));
    expect(outer).toHaveLength(1);
    expect(outer[0]).toHaveAttribute("data-state", "active");
    expect(subtab("Chronic Physical Inactivity")).toHaveAttribute("data-state", "active");
    expectExpandedReference();
  });

  it("opens the inactivity subtab on /frailty-calculator#chronic-physical-inactivity", () => {
    const url = "/frailty-calculator#chronic-physical-inactivity";
    window.history.replaceState({}, "", url);
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[url]}>
          <FrailtyCalculator />
        </MemoryRouter>
      </HelmetProvider>,
    );
    expect(subtab("Chronic Physical Inactivity")).toHaveAttribute("data-state", "active");
    expectExpandedReference();
  });
});

function fireEventClick(el: Element) {
  // Radix Tabs activates a trigger on mousedown.
  fireEvent.mouseDown(el, { button: 0 });
}
