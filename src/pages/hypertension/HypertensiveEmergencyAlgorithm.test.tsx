import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HypertensiveEmergencyAlgorithm from "@/pages/hypertension/HypertensiveEmergencyAlgorithm";
import { getNode } from "@/lib/htn-emergency-algorithm";

const INTENDED =
  "Clinician reference and decision-support data. Clinical review and local protocol validation are required before deployment. The document does not generate medication orders.";

const click = (name: RegExp | string) => fireEvent.click(screen.getByRole("radio", { name }));
const cont = () => fireEvent.click(screen.getByRole("button", { name: "Continue" }));

describe("HypertensiveEmergencyAlgorithm", () => {
  it("shows the verbatim disclaimer and no order controls", () => {
    render(<HypertensiveEmergencyAlgorithm />);
    expect(screen.getByTestId("htn-emergency-disclaimer").textContent).toContain(INTENDED);
    expect(screen.queryAllByRole("button", { name: /prescri(be|ption)|medication order|sign order/i })).toHaveLength(0);
    expect(screen.queryAllByRole("heading", { name: /prescri(be|ption)|medication order|sign order/i })).toHaveLength(0);
  });

  it("walks to severe BP without injury", () => {
    render(<HypertensiveEmergencyAlgorithm />);
    expect(screen.queryByRole("button", { name: "Back" })).toBeNull();
    const group = (n: string) => within(screen.getByRole("radiogroup", { name: n }));
    fireEvent.click(group("Obstetric sustained severe hypertension").getByRole("radio", { name: "No" }));
    fireEvent.click(group("Acute target organ injury").getByRole("radio", { name: "Absent" }));
    cont();
    const card = screen.getByTestId("htn-current-node");
    expect(card.getAttribute("data-node-id")).toBe("severe_bp_without_injury");
    expect(screen.getByText("End of pathway")).toBeTruthy();
    expect(within(card).getByText(getNode("severe_bp_without_injury").actions![0])).toBeTruthy();
  });

  it("shows medication reference on the aortic dissection step", () => {
    render(<HypertensiveEmergencyAlgorithm />);
    const group = (n: string) => within(screen.getByRole("radiogroup", { name: n }));
    fireEvent.click(group("Obstetric sustained severe hypertension").getByRole("radio", { name: "No" }));
    fireEvent.click(group("Acute target organ injury").getByRole("radio", { name: "Suspected or confirmed" }));
    cont();
    click("Yes");
    cont();
    click("Aortic dissection");
    cont();
    const card = screen.getByTestId("htn-current-node");
    expect(card.getAttribute("data-node-id")).toBe("aortic_dissection");
    expect(within(card).getByText(/Medication reference only/)).toBeTruthy();
    expect(card.textContent).not.toMatch(/medication order/i);
  });
});
