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
