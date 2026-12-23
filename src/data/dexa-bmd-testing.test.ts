import { describe, expect, it } from "vitest";
import {
  DEXA_DIABETES_ADULT_FRACTURE,
  DEXA_DIABETES_ADULTS_65,
  DEXA_DIABETES_POSTMENOPAUSAL_OR_MEN_50,
  DEXA_DIABETES_RISK_FACTORS,
  dexaBmdTesting,
  evaluateDexaIndication,
  type DexaCheckerInput,
} from "./dexa-bmd-testing";

const baseInput = (overrides: Partial<DexaCheckerInput> = {}): DexaCheckerInput => ({
  sex: "male",
  age: 55,
  menopausal: null,
  riskFactors: [],
  adultIndications: [],
  diabetes: false,
  adultFractureHistory: false,
  diabetesRiskFactors: [],
  ...overrides,
});

describe("dexa-bmd-testing diabetes data", () => {
  it("stores the diabetes DEXA criteria verbatim", () => {
    expect(dexaBmdTesting.indications.diabetes.adults_65_or_older.criteria).toBe(
      "Adults with diabetes aged ≥65 years, regardless of additional risk factors.",
    );
    expect(dexaBmdTesting.indications.diabetes.postmenopausal_women_and_men_50_or_older.criteria).toBe(
      "Postmenopausal women and men aged ≥50 years with diabetes who have a history of fracture in adulthood or any of the following risk factors:",
    );
    expect(
      dexaBmdTesting.indications.diabetes.postmenopausal_women_and_men_50_or_older.risk_factors.map(
        (factor) => factor.label,
      ),
    ).toEqual([
      "Substantial or rapid weight loss",
      "Frequent hypoglycemia",
      "Diabetes duration >10 years",
      "Use of insulin, thiazolidinediones, or sulfonylureas",
      "A1C >8%",
      "Peripheral or autonomic neuropathy, retinopathy, or nephropathy",
      "Frequent falls",
      "Prednisone >2.5 mg/day for ≥3 months",
    ]);
    expect(
      dexaBmdTesting.indications.diabetes.postmenopausal_women_and_men_50_or_older.risk_factors[0]
        .newIn2027,
    ).toBe(true);
  });

  it("keeps the existing ISCD decision-logic entries and adds the diabetes criteria", () => {
    expect(dexaBmdTesting.decision_logic.dexa_indicated_if_any).toEqual([
      "Female age >= 65 years",
      "Male age >= 70 years",
      "Postmenopausal woman < 65 years with risk factor for low bone mass",
      "Woman during menopausal transition with clinical fracture risk factor",
      "Man < 70 years with risk factor for low bone mass",
      "Fragility fracture",
      "Disease or condition associated with low bone mass or bone loss",
      "Medication associated with low bone mass or bone loss",
      "Considering pharmacologic osteoporosis treatment",
      "Monitoring pharmacologic osteoporosis treatment",
      "Evidence of bone loss would change management",
      DEXA_DIABETES_ADULTS_65,
      DEXA_DIABETES_POSTMENOPAUSAL_OR_MEN_50,
    ]);
  });

  it("leaves the existing ISCD indication text unchanged", () => {
    expect(dexaBmdTesting.indications.women.age_65_or_older.criteria).toBe(
      "All women aged 65 years or older",
    );
    expect(dexaBmdTesting.indications.men.age_70_or_older.criteria).toBe(
      "All men aged 70 years or older",
    );
    expect(dexaBmdTesting.indications.women.postmenopausal_under_65.risk_factors).toEqual([
      "Low body weight",
      "Prior fracture",
      "High-risk medication use",
      "Disease or condition associated with low bone mass or bone loss",
    ]);
  });
});

describe("evaluateDexaIndication diabetes logic", () => {
  it("indicates DXA for an adult with diabetes aged ≥65 without additional risk factors", () => {
    const man = evaluateDexaIndication(baseInput({ sex: "male", age: 65, diabetes: true }));
    expect(man).toEqual({
      indicated: true,
      reasons: [DEXA_DIABETES_ADULTS_65],
    });

    const woman = evaluateDexaIndication(
      baseInput({
        sex: "female",
        age: 68,
        menopausal: "postmenopausal",
        diabetes: true,
      }),
    );
    expect(woman?.indicated).toBe(true);
    expect(woman?.reasons).toContain("Female age ≥ 65 years");
    expect(woman?.reasons).toContain(DEXA_DIABETES_ADULTS_65);
  });

  it("does not use the diabetes age ≥65 rule below 65", () => {
    const result = evaluateDexaIndication(baseInput({ sex: "male", age: 64, diabetes: true }));
    expect(result).toEqual({ indicated: false, reasons: [] });
  });

  it("indicates DXA for a postmenopausal woman with diabetes and an adult fracture history", () => {
    const result = evaluateDexaIndication(
      baseInput({
        sex: "female",
        age: 56,
        menopausal: "postmenopausal",
        diabetes: true,
        adultFractureHistory: true,
      }),
    );
    expect(result?.indicated).toBe(true);
    expect(result?.reasons).toContain(DEXA_DIABETES_ADULT_FRACTURE);
  });

  it("indicates DXA for a man aged ≥50 with diabetes and an adult fracture history", () => {
    const result = evaluateDexaIndication(
      baseInput({
        sex: "male",
        age: 50,
        diabetes: true,
        adultFractureHistory: true,
      }),
    );
    expect(result).toEqual({
      indicated: true,
      reasons: [DEXA_DIABETES_ADULT_FRACTURE],
    });
  });

  it.each(DEXA_DIABETES_RISK_FACTORS.map((factor) => factor.label))(
    "indicates DXA for a man aged ≥50 with diabetes and %s",
    (factor) => {
      const result = evaluateDexaIndication(
        baseInput({
          sex: "male",
          age: 52,
          diabetes: true,
          diabetesRiskFactors: [factor],
        }),
      );
      expect(result?.indicated).toBe(true);
      expect(result?.reasons).toContain(factor);
    },
  );

  it.each(DEXA_DIABETES_RISK_FACTORS.map((factor) => factor.label))(
    "indicates DXA for a postmenopausal woman with diabetes and %s",
    (factor) => {
      const result = evaluateDexaIndication(
        baseInput({
          sex: "female",
          age: 54,
          menopausal: "postmenopausal",
          diabetes: true,
          diabetesRiskFactors: [factor],
        }),
      );
      expect(result?.indicated).toBe(true);
      expect(result?.reasons).toContain(factor);
    },
  );

  it("lists every matched diabetes criterion", () => {
    const result = evaluateDexaIndication(
      baseInput({
        sex: "male",
        age: 58,
        diabetes: true,
        adultFractureHistory: true,
        diabetesRiskFactors: [
          "Substantial or rapid weight loss",
          "A1C >8%",
          "Prednisone >2.5 mg/day for ≥3 months",
        ],
      }),
    );
    expect(result?.indicated).toBe(true);
    expect(result?.reasons).toEqual([
      DEXA_DIABETES_ADULT_FRACTURE,
      "Substantial or rapid weight loss",
      "A1C >8%",
      "Prednisone >2.5 mg/day for ≥3 months",
    ]);
  });

  it("does not indicate DXA from diabetes risk factors without diabetes", () => {
    const result = evaluateDexaIndication(
      baseInput({
        sex: "male",
        age: 55,
        diabetes: false,
        diabetesRiskFactors: ["A1C >8%"],
        adultFractureHistory: true,
      }),
    );
    expect(result).toEqual({ indicated: false, reasons: [] });
  });

  it("does not apply the second diabetes pathway to a man younger than 50", () => {
    const result = evaluateDexaIndication(
      baseInput({
        sex: "male",
        age: 49,
        diabetes: true,
        diabetesRiskFactors: ["A1C >8%"],
      }),
    );
    expect(result).toEqual({ indicated: false, reasons: [] });
  });

  it("does not apply the second diabetes pathway to a premenopausal woman under 65", () => {
    const result = evaluateDexaIndication(
      baseInput({
        sex: "female",
        age: 55,
        menopausal: "premenopausal",
        diabetes: true,
        diabetesRiskFactors: ["Frequent falls"],
      }),
    );
    expect(result).toEqual({ indicated: false, reasons: [] });
  });

  it("still applies the existing ISCD male age ≥70 rule", () => {
    const result = evaluateDexaIndication(baseInput({ sex: "male", age: 70, diabetes: false }));
    expect(result).toEqual({
      indicated: true,
      reasons: ["Male age ≥ 70 years"],
    });
  });
});
