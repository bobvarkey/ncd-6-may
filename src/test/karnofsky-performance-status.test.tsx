import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { KarnofskyPerformanceStatus } from "@/components/KarnofskyPerformanceStatus";

afterEach(cleanup);

const renderScale = () => render(<KarnofskyPerformanceStatus />);

const kpsRow = (score: number) =>
  screen.getByRole("button", { name: new RegExp(`^KPS ${score}: `) });

describe("Karnofsky Performance Status under the frailty score", () => {
  it("shows every supplied KPS state from 100 down to 20", () => {
    renderScale();
    screen.getByRole("heading", { name: /Karnofsky Performance Status \(KPS\)/ });
    const card = document.getElementById("karnofsky-performance-status");
    expect(card).not.toBeNull();

    const states = [
      "Healthy, no symptoms or signs of disease",
      "Capable of normal activity, few symptoms or signs of disease",
      "Normal activity with some difficulty, some symptoms or signs",
      "Caring for self, not capable of normal activity or work",
      "Requiring some help, can take care of most personal requirements",
      "Requires help often, requires frequent medical care",
      "Disabled, requires special care and help",
      "Severely disabled, hospital admission indicated but no risk of death",
      "Very ill, urgently requiring admission, requires supportive measures or treatment",
    ];
    for (const state of states) {
      expect(card?.textContent).toContain(state);
    }
    for (const score of [100, 90, 80, 70, 60, 50, 40, 30, 20]) {
      expect(kpsRow(score)).toBeTruthy();
    }
    expect(screen.queryByRole("button", { name: /^KPS 10: / })).toBeNull();
  });

  it("shows the treatment & trial eligibility note with the KPS 70 threshold", () => {
    renderScale();
    const description = screen.getByText(/Helps assess whether a patient can tolerate intensive treatments/);
    const box = description.closest("div");
    expect(box?.textContent).toContain("Treatment & Trial Eligibility");
    expect(box?.textContent).toContain(
      "Helps assess whether a patient can tolerate intensive treatments such as chemotherapy",
    );
    expect(box?.textContent).toContain("A KPS of 70 or higher is a common trial threshold");
    expect(box?.textContent).toContain("eligibility criteria vary by protocol");
    expect(screen.getByText("KPS ≥ 70 common threshold")).toBeTruthy();
  });

  it("marks a selected KPS score and clears it", () => {
    renderScale();
    fireEvent.click(kpsRow(70));
    expect(screen.getByText("Selected: KPS 70")).toBeTruthy();

    const clear = screen.getByRole("button", { name: "Clear KPS" });
    expect(clear.hasAttribute("disabled")).toBe(false);
    fireEvent.click(clear);
    expect(screen.queryByText("Selected: KPS 70")).toBeNull();
    expect(screen.getByRole("button", { name: "Clear KPS" }).hasAttribute("disabled")).toBe(true);
  });
});
