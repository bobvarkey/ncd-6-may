/**
 * Synergistic erythrocytosis chart supplied by Dr Boby Varkey.
 * Clinical strings are transcribed from the image. Do not add claims,
 * thresholds, or citations that are not on the chart.
 * The stray subtitle line on the image is omitted from alt text and transcription.
 */

import sglt2SynergisticErythrocytosisUrl from "@/assets/sglt2-synergistic-erythrocytosis.jpg";

export const SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SRC = sglt2SynergisticErythrocytosisUrl;

export const SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID = "sglt2-synergistic-erythrocytosis";

export const SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_HEADING =
  "Synergistic Erythrocytosis: SGLT2 Inhibitors & Concurrent Risk Factors";

export const SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_HOVER =
  "Mechanisms of Additive Hemoglobin & Hematocrit Elevation in Clinical Practice";

export const SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_IMAGE_SHA256 =
  "7a0a98903a4c5b1040ed69703896e3578539daddf2c0a3f560c88ee89802d9f5";

export const SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_IMAGE_PATH =
  "src/assets/sglt2-synergistic-erythrocytosis.jpg";

export const SGLT2_SYNERGISTIC_CORE_HEADING = "SGLT2 inhibitor core mechanism";

export const SGLT2_SYNERGISTIC_CORE_STEPS = [
  "SGLT2 inhibition",
  "Decreased renal cortical O₂ consumption",
  "HIF-2α & SIRT1 activation → Increased Erythropoietin (EPO)",
  "Hepcidin suppression → Increased iron availability & mobilization",
  "Osmotic diuresis → Hemoconcentration (plasma volume contraction)",
  "Accelerated Erythropoiesis (RBC Production)",
] as const;

export const SGLT2_SYNERGISTIC_TRT_HEADING = "Testosterone replacement therapy (TRT)";

export const SGLT2_SYNERGISTIC_TRT_POINTS = [
  "Direct bone marrow stimulation & erythroid progenitor proliferation",
  "Additive hepcidin suppression (profound iron mobilization)",
  "High incidence of Hct >54% when combined with SGLT2 inhibitors",
] as const;

export const SGLT2_SYNERGISTIC_OSA_HEADING = "Obstructive sleep apnea (OSA)";

export const SGLT2_SYNERGISTIC_OSA_POINTS = [
  "Nocturnal intermittent hypoxia triggering hypoxemic stress",
  "Chronic HIF-1α & HIF-2α upregulation",
  "Blunted overnight EPO suppression sustaining erythropoiesis",
] as const;

export const SGLT2_SYNERGISTIC_SMOKING_HEADING = "Tobacco smoking";

export const SGLT2_SYNERGISTIC_SMOKING_POINTS = [
  "Carboxyhemoglobin (COHb) formation (functional hypoxia)",
  "Left-shifted O₂ dissociation curve (impaired tissue O₂ delivery)",
  "Compensatory EPO surge + chronic plasma volume contraction",
] as const;

export const SGLT2_SYNERGISTIC_WORKUP_HEADING = "Clinical takeaway & workup checklist";

export const SGLT2_SYNERGISTIC_WORKUP_STEPS = [
  {
    title: "Check Baseline CBC",
    detail: "Review Hgb/Hct prior to starting SGLT2i or TRT; distinguish pre-existing polycythemia.",
  },
  {
    title: "Evaluate Serum EPO First",
    detail:
      "Normal/High EPO → Secondary (SGLT2i + risk factors). Suppressed/Low EPO → Check JAK2 V617F mutation / PV.",
  },
  {
    title: "Address Modifiable Amplifiers",
    detail:
      "Optimize CPAP adherence, smoking cessation, TRT dose reduction before stopping essential cardiorenal SGLT2i therapy.",
  },
] as const;

export const SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ALT =
  "Synergistic erythrocytosis infographic: SGLT2 inhibitor core mechanism with testosterone replacement therapy, obstructive sleep apnea, and tobacco smoking, plus a three-step workup checklist.";

export const SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_GALLERY_LABEL =
  "Synergistic Erythrocytosis: SGLT2 Inhibitors & Concurrent Risk Factors";

export const SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_GALLERY_DESCRIPTION =
  "SGLT2 inhibitor erythrocytosis with testosterone replacement, obstructive sleep apnea, and tobacco smoking, plus a baseline CBC, serum EPO, and amplifier checklist";

export const SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SEARCH = {
  id: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID,
  label: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_HEADING,
  path: `/anemia?tab=erythrocytosis#${SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID}`,
  keywords: [
    "synergistic erythrocytosis",
    "sglt2 synergistic erythrocytosis",
    "sglt2 concurrent risk factors",
    "sglt2 trt erythrocytosis",
    "testosterone sglt2 erythrocytosis",
    "osa sglt2 erythrocytosis",
    "sleep apnea sglt2 erythrocytosis",
    "smoking sglt2 erythrocytosis",
    "sglt2 hepcidin erythrocytosis",
  ],
} as const;

export function isSglt2SynergisticErythrocytosisHash(hash: string) {
  return hash.replace(/^#/, "") === SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID;
}
