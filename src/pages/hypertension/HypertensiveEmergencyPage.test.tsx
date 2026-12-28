import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HypertensiveEmergencyPage from "@/pages/hypertension/HypertensiveEmergencyPage";
import { PAGE_COPY } from "@/pages/hypertension/htn-emergency-page-copy";
import { HTN_EMERGENCY_ALGORITHM, getNode } from "@/lib/htn-emergency-algorithm";

const INTENDED = HTN_EMERGENCY_ALGORITHM.intended_use;

describe("HypertensiveEmergencyPage layout", () => {
  it("renders the page copy and intended_use verbatim", () => {
    render(<HypertensiveEmergencyPage />);
    const page = screen.getByTestId("htn-emergency-page");
    for (const text of [
      PAGE_COPY.eyebrow,
      PAGE_COPY.title,
      PAGE_COPY.subtitle,
      PAGE_COPY.callout,
      PAGE_COPY.pathway,
      PAGE_COPY.medicationReference,
      PAGE_COPY.bpAtAssessment,
      PAGE_COPY.systolic,
      PAGE_COPY.diastolic,
      PAGE_COPY.bpHint,
      PAGE_COPY.bpAlone,
      PAGE_COPY.pathwayNotes,
      PAGE_COPY.pathwayNotesBody,
      PAGE_COPY.clinicalSources,
      PAGE_COPY.clinicalSourcesBody,
      INTENDED,
    ]) {
      expect(page.textContent).toContain(text);
    }
  });

  it("shows a medication reference catalog with no order controls", () => {
    render(<HypertensiveEmergencyPage />);
    const panel = screen.getByTestId("htn-medication-catalog");
    expect(within(panel).getByText("Labetalol")).toBeTruthy();
    expect(panel.textContent).toMatch(/Oral regimens in source|Intravenous regimens in source/);
    expect(screen.queryAllByRole("button", { name: /prescri(be|ption)|medication order|sign order/i })).toHaveLength(0);
    expect(panel.textContent).not.toMatch(/\b(prescribe|Rx)\b/i);
  });

  it("shows applicable thresholds without changing pathway routing", () => {
    render(<HypertensiveEmergencyPage />);
    fireEvent.change(screen.getByLabelText(PAGE_COPY.systolic), { target: { value: "170" } });
    fireEvent.change(screen.getByLabelText(PAGE_COPY.diastolic), { target: { value: "100" } });
    const results = screen.getByTestId("htn-threshold-results");
    expect(results.textContent).toMatch(/SBP >= 160/);
    expect(results.textContent).toMatch(/entered BP meets this source threshold/);
    const group = (n: string) => within(screen.getByRole("radiogroup", { name: n }));
    fireEvent.click(group("Obstetric sustained severe hypertension").getByRole("radio", { name: "No" }));
    fireEvent.click(group("Acute target organ injury").getByRole("radio", { name: "Absent" }));
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    const card = screen.getByTestId("htn-current-node");
    expect(card.getAttribute("data-node-id")).toBe("severe_bp_without_injury");
    expect(within(card).getByText(getNode("severe_bp_without_injury").actions![0])).toBeTruthy();
  });
});
