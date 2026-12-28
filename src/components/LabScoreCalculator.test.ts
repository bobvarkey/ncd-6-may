import { describe, expect, it } from "vitest";
import { computeScores } from "./LabScoreCalculator";

function score(v: Record<string, number>, name: string) {
  return computeScores(v).find((s) => s.name === name);
}

describe("computeScores — iron panel", () => {
  it("flags absolute iron deficiency when ferritin <30", () => {
    const ferritin = score({ ferritin: 12 }, "Ferritin");
    expect(ferritin?.interpretation).toContain("Iron deficiency");
    const status = score({ ferritin: 12 }, "Iron Status");
    expect(status?.interpretation).toContain("Absolute iron deficiency");
    expect(status?.tone).toBe("warn");
  });

  it("derives TSAT from serum iron + TIBC and calls low values deficiency", () => {
    const tsat = score({ serumIron: 40, tibc: 320 }, "TSAT (Transferrin Saturation)");
    expect(tsat?.value).toBe("13 %");
    expect(tsat?.interpretation).toContain("Low (<20%)");
    const status = score({ serumIron: 40, tibc: 320 }, "Iron Status");
    expect(status?.interpretation).toContain("iron deficiency likely");
  });

  it("flags functional iron deficiency (ferritin <100 + TSAT <20%)", () => {
    const status = score({ ferritin: 60, serumIron: 40, tibc: 320 }, "Iron Status");
    expect(status?.interpretation).toContain("Functional iron deficiency");
  });

  it("flags overload pattern when TSAT >50% and ferritin >300", () => {
    const status = score({ ferritin: 850, tsat: 60 }, "Iron Status");
    expect(status?.value).toBe("Overload pattern");
    expect(status?.interpretation).toContain("hemochromatosis");
    expect(status?.tone).toBe("danger");
  });

  it("keeps a reassuring status when values are normal", () => {
    const status = score({ ferritin: 120, tsat: 30 }, "Iron Status");
    expect(status?.value).toBe("Reassuring");
    expect(status?.tone).toBe("normal");
  });
});

describe("computeScores — liver panel", () => {
  it("flags elevated transaminases, bilirubin and low albumin", () => {
    expect(score({ alt: 85 }, "ALT")?.interpretation).toContain("hepatocellular injury");
    expect(score({ ast: 70 }, "AST")?.interpretation).toContain("Elevated (>40)");
    expect(score({ bilirubin: 3.0 }, "Total Bilirubin")?.interpretation).toContain("Jaundice");
    expect(score({ albumin: 3.1 }, "Albumin")?.interpretation).toContain("Low (<3.5)");
  });

  it("recognises the cholestatic pattern with ALP + GGT", () => {
    const alp = score({ alp: 150, ggt: 95 }, "ALP (Alkaline Phosphatase)");
    expect(alp?.interpretation.toLocaleLowerCase()).toContain("cholestatic (hepatic) pattern");
    const ggt = score({ ggt: 95 }, "GGT");
    expect(ggt?.interpretation).toContain("cholestasis / alcohol");
  });

  it("attributes elevated ALP to bone source when GGT is normal", () => {
    const alp = score({ alp: 150, ggt: 40 }, "ALP (Alkaline Phosphatase)");
    expect(alp?.interpretation).toContain("bone source");
  });

  it("computes APRI and FIB-4 with fibrosis interpretation", () => {
    const apri = score({ ast: 80, platelet: 180 }, "APRI");
    expect(apri?.value).toBe("1.11");
    expect(apri?.interpretation).toContain("cirrhosis likely");

    // FIB-4 = age × AST / (platelet × √ALT) = 58×80 / (180×√55) ≈ 3.48
    const fib4 = score({ age: 58, ast: 80, alt: 55, platelet: 180 }, "FIB-4");
    expect(fib4).toBeDefined();
    expect(parseFloat(fib4!.value)).toBeGreaterThan(3.25);
    expect(fib4?.interpretation).toContain("advanced fibrosis");
  });

  it("keeps normal transaminases unflagged", () => {
    const alt = score({ alt: 25 }, "ALT");
    expect(alt?.tone).toBe("normal");
    expect(alt?.interpretation).toContain("Normal");
  });
});

describe("computeScores — lipid therapy recommendation", () => {
  function rec(v: Record<string, number>) {
    return score(v, "Lipid Therapy Recommendation");
  }

  it("tiers LDL ≥190 to very high risk with <50 goal and warns above goal", () => {
    const r = rec({ ldl: 210 });
    expect(r?.value).toBe("Very High Risk — LDL goal < 50");
    expect(r?.interpretation).toContain("Atorva 40-80");
    expect(r?.interpretation).toContain("non-HDL <80");
    expect(r?.tone).toBe("warn"); // LDL 210 > 50 → above goal
  });

  it("raises diabetes to high risk (LDL <70) even with near-normal LDL", () => {
    const r = rec({ hba1c: 7.1, ldl: 110 });
    expect(r?.value).toBe("High Risk — LDL goal < 70");
    expect(r?.interpretation).toContain("Basis: Diabetes");
  });

  it("tiers CKD eGFR <45 to very high risk", () => {
    const r = rec({ egfr: 30, ldl: 130 });
    expect(r?.value).toBe("Very High Risk — LDL goal < 50");
    expect(r?.interpretation).toContain("Basis: CKD G3b-5");
  });

  it("tiers LDL ≥160 to high risk", () => {
    expect(rec({ ldl: 170 })?.value).toBe("High Risk — LDL goal < 70");
  });

  it("tiers LDL 130-159 to moderate risk with <100 goal", () => {
    const r = rec({ ldl: 140 });
    expect(r?.value).toBe("Moderate Risk — LDL goal < 100");
    expect(r?.interpretation).toContain("Moderate-intensity statin");
    expect(r?.tone).toBe("warn"); // above goal
  });

  it("marks low risk as lifestyle with a normal (at-goal) tone", () => {
    const r = rec({ ldl: 95 });
    expect(r?.value).toBe("Low Risk — LDL goal < 100");
    expect(r?.interpretation).toContain("Lifestyle");
    expect(r?.tone).toBe("normal");
  });

  it("uses Friedewald LDL when direct LDL absent", () => {
    // TC 210, HDL 42, TG 156 → LDL ≈ 137 → Moderate Risk
    const r = rec({ totalChol: 210, hdl: 42, trig: 156 });
    expect(r?.value).toBe("Moderate Risk — LDL goal < 100");
  });

  it("does not emit a recommendation without any lipid input", () => {
    expect(rec({ sodium: 138 })).toBeUndefined();
  });
});
