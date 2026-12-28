import { useEffect } from "react";
import dkaClinicalEssentialsUrl from "@/assets/dka-clinical-essentials.png";
import dkaDiagnosingGlucoseUnder250Url from "@/assets/dka-diagnosing-glucose-under-250.jpg";
import dkaResolutionCheckBloodKetonesUrl from "@/assets/dka-resolution-check-blood-ketones.jpg";

export const DKA_CLINICAL_REFERENCE_CHARTS_ID = "dka-clinical-reference-charts";
export const DKA_CLINICAL_REFERENCE_CHARTS_HEADING = "DKA clinical reference charts";
export const DKA_CLINICAL_REFERENCE_CHART_CAPTION = "Tap to enlarge.";
export const DKA_CLINICAL_REFERENCE_CHARTS_PATH = "/hyperglycemic-emergency";
export const DKA_CLINICAL_REFERENCE_CHARTS_TREATMENT_PATH = "/diabetes/treatment";

export const DKA_CLINICAL_ESSENTIALS_ID = "dka-clinical-essentials";
export const DKA_CLINICAL_ESSENTIALS_SRC = dkaClinicalEssentialsUrl;
export const DKA_CLINICAL_ESSENTIALS_HEADING =
  "DKA: The clinical essentials — Diagnose, treat, confirm resolution";
export const DKA_CLINICAL_ESSENTIALS_ALT =
  "Clinical reference chart titled DKA: The clinical essentials. Diagnose, treat, confirm resolution. Diagnose: all three of diabetes or glucose at least 200 mg/dL; beta-hydroxybutyrate (BHB) at least 3 mmol/L or urine ketones at least 2+; pH less than 7.3 or HCO3- less than 18 mmol/L. SGLT2-associated DKA may occur with glucose less than 200 mg/dL. Fluids and potassium: assess volume status and use smaller 250 mL boluses with reassessment in heart or kidney failure. If K+ is less than 3.5 mmol/L, replace first and delay insulin until K+ is greater than 3.5. Target K+ 4–5 mmol/L. Insulin: mild uncomplicated DKA may use monitored subcutaneous rapid-acting insulin every 1–2 h; otherwise IV insulin. Give basal insulin 2–4 h before stopping IV insulin. Monitor and resolve: VBG is sufficient for pH; ABG is not routinely needed. Glucose every 1–2 h; BHB, venous pH, electrolytes and creatinine every 4 h. Resolved: BHB less than 0.6 mmol/L AND (venous pH at least 7.3 OR HCO3- at least 18 mmol/L). SGLT2 safety: hold during acute illness, dehydration, fasting or suspected DKA. Before elective surgery, hold empagliflozin, dapagliflozin or canagliflozin at least 3 days; ertugliflozin at least 4 days. Check ketones and acid-base status even when glucose looks reassuring. Adult hyperglycemic crises consensus report (2024); ADA hospital care (2026).";

export const DKA_DIAGNOSING_GLUCOSE_UNDER_250_ID = "dka-diagnosing-glucose-under-250";
export const DKA_DIAGNOSING_GLUCOSE_UNDER_250_SRC = dkaDiagnosingGlucoseUnder250Url;
export const DKA_DIAGNOSING_GLUCOSE_UNDER_250_HEADING =
  "Shift #1 — Diagnosing DKA: glucose under 250?";
export const DKA_DIAGNOSING_GLUCOSE_UNDER_250_ALT =
  "Clinical reference chart titled Shift #1 Diagnosing DKA: glucose under 250? A patient taking Jardiance for type 2 diabetes has abdominal pain and vomiting. Glucose 168 mg/dL, BHB 4.2 mmol/L, pH 7.28. Is this DKA? Yes. Adults must meet all three criteria. D Diabetes: known diabetes OR glucose at least 200 mg/dL. K Ketosis: blood BHB at least 3 mmol/L OR urine ketones at least 2+. A Acidosis: pH less than 7.3 OR bicarbonate less than 18 mmol/L. The practice shift: suspect DKA? Check blood beta-hydroxybutyrate (BHB) and a venous blood gas, even if glucose is near normal. This can happen with SGLT2 inhibitors.";

export const DKA_RESOLUTION_CHECK_BLOOD_KETONES_ID = "dka-resolution-check-blood-ketones";
export const DKA_RESOLUTION_CHECK_BLOOD_KETONES_SRC = dkaResolutionCheckBloodKetonesUrl;
export const DKA_RESOLUTION_CHECK_BLOOD_KETONES_HEADING =
  "Shift #1 Part 2 — When has DKA resolved? Check blood ketones";
export const DKA_RESOLUTION_CHECK_BLOOD_KETONES_ALT =
  "Clinical reference chart titled Shift #1 Part 2 When has DKA resolved? Check blood ketones. How often have we said, keep the drip going until the gap closes twice? What should we follow? Monitor during treatment: every 1–2 hours bedside glucose; every 4 hours BHB, venous pH, electrolytes, phosphate and creatinine. Potassium: 2 hours after starting insulin, then every 4 hours. DKA resolution criteria: BHB less than 0.6 mmol/L AND either venous pH at least 7.3 or bicarbonate at least 18 mmol/L. The practice shift: follow BHB and acid-base status. Lactate can keep the gap elevated, and saline can leave bicarbonate low even after the ketoacidosis has resolved.";

export const DKA_CLINICAL_REFERENCE_CHARTS = [
  {
    id: DKA_CLINICAL_ESSENTIALS_ID,
    src: DKA_CLINICAL_ESSENTIALS_SRC,
    heading: DKA_CLINICAL_ESSENTIALS_HEADING,
    alt: DKA_CLINICAL_ESSENTIALS_ALT,
    galleryLabel: "DKA: The Clinical Essentials",
    galleryDescription:
      "Diagnose, treat, and confirm DKA resolution — diagnostic triad, fluids and potassium, insulin, monitoring, and SGLT2 safety",
    keywords: [
      "dka clinical essentials",
      "dka diagnose treat resolve",
      "sglt2 dka",
      "euglycemic dka",
      "potassium 3.5",
      "basal insulin before stopping iv",
    ],
  },
  {
    id: DKA_DIAGNOSING_GLUCOSE_UNDER_250_ID,
    src: DKA_DIAGNOSING_GLUCOSE_UNDER_250_SRC,
    heading: DKA_DIAGNOSING_GLUCOSE_UNDER_250_HEADING,
    alt: DKA_DIAGNOSING_GLUCOSE_UNDER_250_ALT,
    galleryLabel: "Diagnosing DKA — Glucose Under 250?",
    galleryDescription:
      "Adult DKA diagnostic triad when glucose is under 250 mg/dL, including SGLT2 inhibitor euglycemic DKA",
    keywords: [
      "diagnosing dka",
      "glucose under 250",
      "jardiance dka",
      "euglycemic dka",
      "beta-hydroxybutyrate",
      "sglt2 inhibitors",
    ],
  },
  {
    id: DKA_RESOLUTION_CHECK_BLOOD_KETONES_ID,
    src: DKA_RESOLUTION_CHECK_BLOOD_KETONES_SRC,
    heading: DKA_RESOLUTION_CHECK_BLOOD_KETONES_HEADING,
    alt: DKA_RESOLUTION_CHECK_BLOOD_KETONES_ALT,
    galleryLabel: "When Has DKA Resolved? Check Blood Ketones",
    galleryDescription:
      "DKA monitoring intervals and resolution criteria using BHB and venous acid-base status rather than anion-gap closure alone",
    keywords: [
      "dka resolution",
      "check blood ketones",
      "bhb less than 0.6",
      "anion gap",
      "venous ph",
      "dka monitoring",
    ],
  },
] as const;

export const DKA_CLINICAL_REFERENCE_CHART_IDS = DKA_CLINICAL_REFERENCE_CHARTS.map((chart) => chart.id);

export const DKA_CLINICAL_REFERENCE_CHART_SEARCH = DKA_CLINICAL_REFERENCE_CHARTS.map((chart) => ({
  id: chart.id,
  label: chart.heading,
  path: `${DKA_CLINICAL_REFERENCE_CHARTS_PATH}#${chart.id}`,
  keywords: [...chart.keywords, "dka", "diabetic ketoacidosis"],
}));

export function isDkaClinicalReferenceChartHash(hash: string) {
  const id = hash.replace("#", "");
  return (
    id === DKA_CLINICAL_REFERENCE_CHARTS_ID ||
    DKA_CLINICAL_REFERENCE_CHART_IDS.includes(id as (typeof DKA_CLINICAL_REFERENCE_CHART_IDS)[number])
  );
}

/** Open the diabetes-treatment DKA/HHS tab when the URL hash targets a DKA chart. */
export function useShowDkaClinicalReferenceCharts(setActiveTab: (tab: "emergency") => void) {
  useEffect(() => {
    const open = () => {
      if (!isDkaClinicalReferenceChartHash(window.location.hash)) return;
      setActiveTab("emergency");
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [setActiveTab]);
}
