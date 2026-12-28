import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HypertensionClinicalCards from "@/pages/hypertension/HypertensionClinicalCards";

describe("HypertensionClinicalCards emergencies tab", () => {
  it("shows the new algorithm and not the old scenario cards", () => {
    render(<HypertensionClinicalCards />);
    fireEvent.click(screen.getByRole("button", { name: "Hypertensive Emergencies" }));
    expect(screen.getByTestId("htn-emergency-algorithm")).toBeTruthy();
    expect(screen.queryByText("Pheochromocytoma Crisis")).toBeNull();
    expect(
      screen.queryByText(/Scenario-specific management algorithms for acute hypertensive crises/),
    ).toBeNull();
  });
});
