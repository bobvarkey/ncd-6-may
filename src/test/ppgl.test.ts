import { describe, expect, it } from "vitest";
import {
  PPGL_ABBREVIATIONS,
  PPGL_FOLD_CHANGE_BANDS,
  PPGL_IMAGING,
  PPGL_LABEL,
  PPGL_LIMITATIONS,
  PPGL_NAMING,
  PPGL_TEST_BRANCHES,
  PPGL_TEST_TRIGGERS,
} from "@/lib/ppgl";

describe("PPGL naming", () => {
  it("states the umbrella term exactly as supplied", () => {
    expect(PPGL_NAMING).toBe(
      "Pheochromocytomas (PCC) and paragangliomas (PGL), referred to as PPGL",
    );
  });

  it("uses the PPGL label for condition names and headings", () => {
    expect(PPGL_LABEL).toBe("Pheochromocytoma / paraganglioma (PPGL)");
  });

  it("expands each abbreviation", () => {
    expect(PPGL_ABBREVIATIONS).toEqual({
      PCC: "pheochromocytoma",
      PGL: "paraganglioma",
      PPGL: "pheochromocytoma and paraganglioma",
    });
  });
});

describe("PPGL diagnostic algorithm data", () => {
  it("lists the three situations that prompt testing", () => {
    expect(PPGL_TEST_TRIGGERS).toHaveLength(3);
    expect(PPGL_TEST_TRIGGERS.join(" | ")).toContain("Incidental imaging finding");
    expect(PPGL_TEST_TRIGGERS.join(" | ")).toContain("Carriers");
  });

  it("routes the plasma draw by whether optimal conditions can be met", () => {
    const yes = PPGL_TEST_BRANCHES.find((b) => b.answer === "Yes");
    const no = PPGL_TEST_BRANCHES.find((b) => b.answer === "No");
    expect(yes?.test).toContain("Plasma metanephrines + 3MT");
    expect(no?.test).toContain("24 h urine metanephrines");
  });

  it("gives a clonidine suppression step for the equivocal fold-change band", () => {
    expect(PPGL_FOLD_CHANGE_BANDS).toHaveLength(3);
    const equivocal = PPGL_FOLD_CHANGE_BANDS.find((b) => b.range === "1–2× ULN");
    expect(equivocal?.action).toContain("Clonidine suppression test");
    expect(PPGL_FOLD_CHANGE_BANDS[0].outcome).toBe("PPGL unlikely");
    expect(PPGL_FOLD_CHANGE_BANDS[2].range).toBe("Above 2× ULN");
  });

  it("names anatomical then functional imaging with its tracers", () => {
    expect(PPGL_IMAGING.anatomical).toContain("CT/MRI with contrast");
    expect(PPGL_IMAGING.functionalTrigger).toContain("metastasis suspicion");
    expect(PPGL_IMAGING.functional).toEqual([
      "64Cu/68Ga-DOTATATE",
      "18F-DOPA",
      "18F-FDG",
      "123I-MIBG",
    ]);
  });

  it("keeps the false-negative and false-positive caveats visible", () => {
    expect(PPGL_LIMITATIONS).toHaveLength(2);
    expect(PPGL_LIMITATIONS.join(" ")).toContain("false negatives");
    expect(PPGL_LIMITATIONS.join(" ")).toContain("false positive");
  });
});
