/**
 * Eosinophilia diagnostic flowchart.
 * Clinical strings are copied verbatim from the supplied chart.
 * Do not reword, expand, or add thresholds that are not on the chart.
 */

import eosinophiliaDiagnosticAlgorithmUrl from "@/assets/eosinophilia-diagnostic-algorithm.jpg";

export const EOSINOPHILIA_ALGORITHM_ID = "eosinophilia-algorithm";
export const EOSINOPHILIA_TAB = "eosinophilia";
export const EOSINOPHILIA_PATH = `/anemia?tab=${EOSINOPHILIA_TAB}`;
export const EOSINOPHILIA_HASH_PATH = `${EOSINOPHILIA_PATH}#${EOSINOPHILIA_ALGORITHM_ID}`;

export const EOSINOPHILIA_HEADING = "Eosinophilia";
export const EOSINOPHILIA_AEC = "Absolute eosinophil count ≥1500 per microliter";
export const EOSINOPHILIA_SRC = eosinophiliaDiagnosticAlgorithmUrl;
export const EOSINOPHILIA_ALT =
  "Eosinophilia — Absolute eosinophil count ≥1500 per microliter";
export const EOSINOPHILIA_CAPTION = "Tap to enlarge.";

export const EOSINOPHILIA_SECONDARY_QUESTION = "Secondary causes ruled out?";
export const EOSINOPHILIA_SECONDARY_CAUSES_HEADING = "Secondary causes";
export const EOSINOPHILIA_SECONDARY_CAUSES = [
  "Neoplasms",
  "Allergies",
  "Adrenal insufficiency",
  "Connective-tissue disorders",
  "Parasitic, fungal, or mycobacterial infections",
] as const;

export const EOSINOPHILIA_MYELOPROLIFERATIVE_LABS = [
  "Normal IgE level",
  "Elevated tryptase level",
  "Very elevated vitamin B₁₂ level",
] as const;
export const EOSINOPHILIA_MYELOPROLIFERATIVE = "Myeloproliferative hypereosinophilic syndrome";

export const EOSINOPHILIA_OTHER_HES_LABS = [
  "Elevated IgE level",
  "Normal tryptase level",
  "Normal vitamin B₁₂ level",
] as const;
export const EOSINOPHILIA_OTHER_HES = [
  "Familial hypereosinophilic syndrome",
  "Idiopathic hypereosinophilic syndrome",
  "Lymphocytic hypereosinophilic syndrome",
  "Overlap hypereosinophilic syndrome",
] as const;
export const EOSINOPHILIA_OVERLAP = "Overlap hypereosinophilic syndrome";
export const EOSINOPHILIA_OVERLAP_CONDITIONS = [
  "Eosinophilic esophagitis",
  "Chronic eosinophilic pneumonia",
  "EGPA",
  "Other conditions",
] as const;

export const EOSINOPHILIA_SEARCH = {
  id: EOSINOPHILIA_ALGORITHM_ID,
  label: "Eosinophilia",
  path: EOSINOPHILIA_HASH_PATH,
  keywords: [
    "eosinophilia",
    "eosinophil",
    "absolute eosinophil count",
    "hypereosinophilic syndrome",
    "HES",
    "EGPA",
    "tryptase",
    "IgE",
  ],
} as const;

export function isEosinophiliaAlgorithmHash(hash: string) {
  return hash.replace(/^#/, "") === EOSINOPHILIA_ALGORITHM_ID;
}
