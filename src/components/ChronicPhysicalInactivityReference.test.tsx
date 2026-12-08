import { render, screen, fireEvent, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { ClinicalFrailtyScale } from "./ClinicalFrailtyScale";
import { CHRONIC_PHYSICAL_INACTIVITY_ID } from "./ChronicPhysicalInactivityReference";
import doc from "@/data/chronic-physical-inactivity.json";
import Geriatrics from "@/pages/Geriatrics";

describe("Chronic Physical Inactivity reference", () => {
  it("renders under the shared frailty scale surface with the anchor and key numbers", () => {
    render(<ClinicalFrailtyScale />);
    const block = document.getElementById(CHRONIC_PHYSICAL_INACTIVITY_ID);
    expect(block).not.toBeNull();
    expect(within(block as HTMLElement).getByText(doc.title)).toBeInTheDocument();

    const trigger = (block as HTMLElement).querySelector("[aria-expanded]");
    expect(trigger).not.toBeNull();
    fireEvent.click(trigger as Element);

    const opened = document.getElementById(CHRONIC_PHYSICAL_INACTIVITY_ID) as HTMLElement;
    expect(within(opened).getByText(doc.definitions.physical_inactivity.description)).toBeInTheDocument();
    expect(opened.textContent).toContain("150");
    expect(opened.textContent).toContain("75");
    expect(opened.textContent).toContain("<= 1.5");
    expect(opened.textContent).toContain("< 5000 steps/day");
    expect(opened.textContent).toContain("VO₂peak < 20 percentile");
    expect(opened.textContent).toContain("31");
    expect(opened.textContent).toContain("15–20");
    expect(opened.textContent).toContain("39");
    expect(opened.textContent).toContain("18");
    expect(opened.textContent).toContain("7.4");
    expect(opened.textContent).toContain("2.8");
    expect(opened.textContent).toContain("21");
    expect(opened.textContent).toContain("46");
    expect(opened.textContent).toContain(doc.determinants.clinical_implication);
    expect(opened.querySelector("table")).not.toBeNull();
  });

  it("opens the geriatrics frailty tab for the anchor", () => {
    window.history.replaceState({}, "", "/geriatrics#chronic-physical-inactivity");
    render(
      <MemoryRouter initialEntries={["/geriatrics#chronic-physical-inactivity"]}>
        <Geriatrics />
      </MemoryRouter>,
    );
    const frailtyTab = screen.getByRole("tab", { name: /Frailty Scale/i });
    expect(frailtyTab).toHaveAttribute("data-state", "active");
    expect(document.getElementById(CHRONIC_PHYSICAL_INACTIVITY_ID)).not.toBeNull();
  });
});
