import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import CarotidFemoralPlaqueUltrasound, {
  CAROTID_FEMORAL_PLAQUE_ULTRASOUND_ID,
} from "@/components/lipids/CarotidFemoralPlaqueUltrasound";

afterEach(cleanup);

const renderSection = () =>
  render(<CarotidFemoralPlaqueUltrasound id={CAROTID_FEMORAL_PLAQUE_ULTRASOUND_ID} />);

describe("standard ultrasound criteria for carotid/femoral plaque", () => {
  it("shows the IMT reference bands and the risk flag cutoff", () => {
    renderSection();
    const box = screen.getByRole("heading", {
      name: "Standard Ultrasound Criteria for Plaque in the Carotid or Femoral Artery",
    }).closest("div");
    expect(box).not.toBeNull();
    expect(box?.textContent).toContain("Normal baseline (< 0.8 mm)");
    expect(box?.textContent).toContain("Mildly increased (0.8 mm – 1.4 mm)");
    expect(box?.textContent).toContain("≥ 1.0 mm");
    expect(box?.textContent).toContain("75th percentile");
  });

  it("lists all three plaque-definition cutoffs", () => {
    renderSection();
    const definition = screen.getByRole("heading", { name: "Plaque definition" }).closest("div");
    expect(definition?.textContent).toContain("Absolute thickness ≥ 1.5 mm");
    expect(definition?.textContent).toContain("smooth and diffuse");
    expect(definition?.textContent).toContain("Focal lumen encroachment (≥ 0.5 mm)");
    expect(definition?.textContent).toContain("protuberant plaque");
    expect(definition?.textContent).toContain("Relative thickening (≥ 50%)");
    expect(definition?.textContent).toContain("≥ 50% thicker than the immediately adjacent normal IMT wall");
  });
});
