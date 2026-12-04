import { describe, expect, it } from "vitest";
import { assessPlaqueMeasurements, EMPTY_PLAQUE_MEASUREMENTS } from "@/lib/plaque-thresholds";

const assess = (overrides = {}) => assessPlaqueMeasurements({ imt: "0.7", focalThickness: "0.7", encroachment: "0.1", adjacentWall: "0.7", ...overrides });

describe("ultrasound plaque measurement thresholds", () => {
  it("counts absolute thickness at 1.5 mm, not just below, including diffuse IMT", () => {
    expect(assess({ imt: "1.5" }).absolute).toBe(true);
    expect(assess({ focalThickness: "1.5" }).absolute).toBe(true);
    expect(assess({ imt: "1.499", focalThickness: "1.499", adjacentWall: "1.2" }).absolute).toBe(false);
  });
  it("counts focal encroachment at 0.5 mm regardless of total thickness", () => {
    expect(assess({ encroachment: "0.5" }).protrusion).toBe(true);
    expect(assess({ encroachment: "0.499" }).protrusion).toBe(false);
    expect(assess({ encroachment: "0.5" }).status).toBe("met");
  });
  it("counts focal thickness at 1.5 times adjacent wall (50%) without rounding into eligibility", () => {
    expect(assess({ focalThickness: "1.2", adjacentWall: "0.8" }).relative).toBe(true);
    expect(assess({ focalThickness: "1.1999", adjacentWall: "0.8" }).relative).toBe(false);
    expect(assess({ focalThickness: "1.2", adjacentWall: "0.8" }).relativePercent).toBeCloseTo(50);
  });
  it("uses the 0.8 mm baseline boundary and a separate 1.0 mm risk flag", () => {
    expect(assess({ imt: "0.799" }).imtBand).toBe("baseline");
    expect(assess({ imt: "0.8" }).imtBand).toBe("increased");
    expect(assess({ imt: "0.999" }).riskFlag).toBe(false);
    expect(assess({ imt: "1.0" }).riskFlag).toBe(true);
    expect(assess({ imt: "1.0" }).status).toBe("not-met");
  });
  it("requires complete measurements before declaring no thresholds met", () => {
    expect(assessPlaqueMeasurements(EMPTY_PLAQUE_MEASUREMENTS).status).toBe("incomplete");
    expect(assess({ adjacentWall: "" }).status).toBe("incomplete");
    expect(assess().status).toBe("not-met");
  });
  it("rejects zero adjacent wall, negative values and non-finite measurements", () => {
    for (const input of [{ adjacentWall: "0" }, { imt: "-1" }, { encroachment: "Infinity" }, { focalThickness: "abc" }]) {
      expect(assess(input).status).toBe("invalid");
      expect(Object.keys(assess(input).errors).length).toBeGreaterThan(0);
    }
  });
});