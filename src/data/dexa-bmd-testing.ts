export const DEXA_DIABETES_ADULTS_65 =
  "Adults with diabetes aged ≥65 years, regardless of additional risk factors.";

export const DEXA_DIABETES_POSTMENOPAUSAL_OR_MEN_50 =
  "Postmenopausal women and men aged ≥50 years with diabetes who have a history of fracture in adulthood or any of the following risk factors:";

export const DEXA_DIABETES_ADULT_FRACTURE = "History of fracture in adulthood";

export const DEXA_DIABETES_NEW_IN_2027 = "New in 2027";

export const DEXA_DIABETES_RISK_FACTORS = [
  {
    id: "substantial_or_rapid_weight_loss",
    label: "Substantial or rapid weight loss",
    newIn2027: true,
  },
  { id: "frequent_hypoglycemia", label: "Frequent hypoglycemia", newIn2027: false },
  { id: "diabetes_duration_over_10_years", label: "Diabetes duration >10 years", newIn2027: false },
  {
    id: "insulin_tzd_or_sulfonylurea",
    label: "Use of insulin, thiazolidinediones, or sulfonylureas",
    newIn2027: false,
  },
  { id: "a1c_over_8", label: "A1C >8%", newIn2027: false },
  {
    id: "neuropathy_retinopathy_or_nephropathy",
    label: "Peripheral or autonomic neuropathy, retinopathy, or nephropathy",
    newIn2027: false,
  },
  { id: "frequent_falls", label: "Frequent falls", newIn2027: false },
  {
    id: "prednisone_over_2_5_mg_for_3_months",
    label: "Prednisone >2.5 mg/day for ≥3 months",
    newIn2027: false,
  },
] as const;

export type DexaDiabetesRiskFactorId = (typeof DEXA_DIABETES_RISK_FACTORS)[number]["id"];

export const dexaBmdTesting = {
  test: "DXA (Dual-energy X-ray Absorptiometry)",
  purpose: "Bone Mineral Density (BMD) assessment",
  indications: {
    women: {
      age_65_or_older: {
        indicated: true,
        criteria: "All women aged 65 years or older",
      },
      postmenopausal_under_65: {
        indicated_if_risk_factors_present: true,
        risk_factors: [
          "Low body weight",
          "Prior fracture",
          "High-risk medication use",
          "Disease or condition associated with low bone mass or bone loss",
        ],
      },
      menopausal_transition: {
        indicated_if_clinical_fracture_risk_factors_present: true,
        risk_factors: [
          "Low body weight",
          "Prior fracture",
          "High-risk medication use",
        ],
      },
      discontinuing_estrogen: {
        recommendation:
          "Consider DXA testing if any of the standard indications for BMD testing are present",
      },
    },
    men: {
      age_70_or_older: {
        indicated: true,
        criteria: "All men aged 70 years or older",
      },
      under_70: {
        indicated_if_risk_factors_present: true,
        risk_factors: [
          "Low body weight",
          "Prior fracture",
          "High-risk medication use",
          "Disease or condition associated with low bone mass or bone loss",
        ],
      },
    },
    all_adults: [
      { indication: "Fragility fracture", dexa_indicated: true },
      {
        indication: "Disease or condition associated with low bone mass or bone loss",
        dexa_indicated: true,
      },
      {
        indication: "Medication associated with low bone mass or bone loss",
        dexa_indicated: true,
      },
      {
        indication: "Being considered for pharmacologic osteoporosis therapy",
        dexa_indicated: true,
      },
      {
        indication: "Currently receiving pharmacologic osteoporosis therapy",
        dexa_indicated: true,
        purpose: "Monitor treatment effect",
      },
      {
        indication:
          "Not currently receiving therapy but demonstration of bone loss would alter management",
        dexa_indicated: true,
      },
    ],
    diabetes: {
      adults_65_or_older: {
        indicated: true,
        criteria: DEXA_DIABETES_ADULTS_65,
      },
      postmenopausal_women_and_men_50_or_older: {
        indicated_if_fracture_or_risk_factors_present: true,
        criteria: DEXA_DIABETES_POSTMENOPAUSAL_OR_MEN_50,
        fracture: DEXA_DIABETES_ADULT_FRACTURE,
        risk_factors: DEXA_DIABETES_RISK_FACTORS,
      },
    },
  },
  decision_logic: {
    dexa_indicated_if_any: [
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
    ],
  },
  output: {
    positive: "DXA/BMD testing indicated",
    negative:
      "No current indication for routine DXA/BMD testing based on the listed criteria",
  },
};

export type DexaCheckerSex = "female" | "male";
export type DexaCheckerMenopausal = "premenopausal" | "transition" | "postmenopausal";

export type DexaCheckerInput = {
  sex: DexaCheckerSex | null;
  age: number | null;
  menopausal: DexaCheckerMenopausal | null;
  riskFactors: readonly string[];
  adultIndications: readonly string[];
  diabetes: boolean;
  adultFractureHistory: boolean;
  diabetesRiskFactors: readonly string[];
};

export type DexaCheckerResult = {
  indicated: boolean;
  reasons: string[];
};

const diabetesRiskFactorLabels = new Set<string>(
  DEXA_DIABETES_RISK_FACTORS.map((factor) => factor.label),
);

export function evaluateDexaIndication(input: DexaCheckerInput): DexaCheckerResult | null {
  const { sex, age, menopausal, riskFactors, adultIndications } = input;
  if (!sex || age === null || !Number.isFinite(age) || age <= 0) return null;
  if (sex === "female" && !menopausal) return null;

  const reasons: string[] = [];

  if (sex === "female" && age >= 65) reasons.push("Female age ≥ 65 years");
  if (sex === "male" && age >= 70) reasons.push("Male age ≥ 70 years");

  if (sex === "female" && age < 65 && menopausal === "postmenopausal" && riskFactors.length > 0) {
    reasons.push("Postmenopausal woman < 65 with risk factor for low bone mass");
  }
  if (sex === "female" && menopausal === "transition" && riskFactors.length > 0) {
    reasons.push("Woman in menopausal transition with clinical fracture risk factor");
  }
  if (sex === "male" && age < 70 && riskFactors.length > 0) {
    reasons.push("Man < 70 with risk factor for low bone mass");
  }

  adultIndications.forEach((indication) => reasons.push(indication));

  if (input.diabetes && age >= 65) {
    reasons.push(DEXA_DIABETES_ADULTS_65);
  }

  const diabetesSecondPathway =
    input.diabetes &&
    ((sex === "female" && menopausal === "postmenopausal") || (sex === "male" && age >= 50));

  if (diabetesSecondPathway) {
    if (input.adultFractureHistory) {
      reasons.push(DEXA_DIABETES_ADULT_FRACTURE);
    }
    for (const factor of input.diabetesRiskFactors) {
      if (diabetesRiskFactorLabels.has(factor) && !reasons.includes(factor)) {
        reasons.push(factor);
      }
    }
  }

  return { indicated: reasons.length > 0, reasons };
}
