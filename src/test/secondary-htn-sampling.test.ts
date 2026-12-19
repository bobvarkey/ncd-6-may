import { describe, expect, it } from "vitest";
import { GLOSSARY } from "@/data/glossary";
import {
  METANEPHRINE_ANALYTES,
  METANEPHRINE_SAMPLING_CLAUSE,
  METANEPHRINE_SAMPLING_NOTE,
  SUPINE_REST_MINUTES,
  METANEPHRINE_PATIENT_PREPARATION,
  ARR_PATIENT_PREPARATION,
} from "@/lib/secondary-htn-sampling";

describe("fractionated metanephrine sampling rule", () => {
  it("names both fractionated analytes", () => {
    expect([...METANEPHRINE_ANALYTES]).toEqual(["metanephrine", "normetanephrine"]);
  });

  it("requires at least 30 minutes fully supine and supine reference ranges", () => {
    expect(SUPINE_REST_MINUTES).toBe(30);
    expect(METANEPHRINE_SAMPLING_CLAUSE).toContain("at least 30 minutes of quiet, fully supine rest");
    expect(METANEPHRINE_SAMPLING_CLAUSE).toContain("draw while still supine and use supine reference ranges");
  });

  it("states the rule as a full sentence naming plasma free metanephrine and normetanephrine", () => {
    expect(METANEPHRINE_SAMPLING_NOTE).toContain(
      "plasma free metanephrine and normetanephrine",
    );
    expect(METANEPHRINE_SAMPLING_NOTE).toContain(
      "fully supine rest for at least 30 minutes",
    );
  });

  it("includes stimulant, exercise and lab-specific fasting preparation", () => {
    const preparation = METANEPHRINE_PATIENT_PREPARATION.join(" ");
    expect(preparation).toContain("Avoid caffeine, nicotine, and strenuous exercise");
    expect(preparation).toContain("lab’s fasting instructions, especially if 3-methoxytyramine is included");
  });

  it("keeps both glossary sampling descriptions aligned with the shared rule", () => {
    expect(GLOSSARY["Fractionated metanephrines"].description).toContain(METANEPHRINE_SAMPLING_CLAUSE);
    expect(GLOSSARY.PPGL.description).toContain(METANEPHRINE_SAMPLING_CLAUSE);
  });

  it("collects morning ARR analytes together with lab-specific posture and electrolyte preparation", () => {
    const preparation = ARR_PATIENT_PREPARATION.join(" ");
    expect(preparation).toContain("aldosterone, renin, and potassium together in the morning");
    expect(preparation).toContain("up for at least 2 hours, then seated quietly for 5–15 minutes");
    expect(preparation).toContain("Avoid dietary sodium restriction for the preceding few days");
    expect(preparation).toContain("correct hypokalaemia before testing when feasible");
    expect(preparation).toContain("low potassium can falsely lower aldosterone");
  });
});
