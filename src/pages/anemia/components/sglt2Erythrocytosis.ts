import sglt2InhibitorsErythrocytosisUrl from "@/assets/sglt2-inhibitors-erythrocytosis.jpg";

export const SGLT2_ERYTHROCYTOSIS_SRC = sglt2InhibitorsErythrocytosisUrl;

export const SGLT2_ERYTHROCYTOSIS_ID = "sglt2-erythrocytosis";

export const SGLT2_ERYTHROCYTOSIS_HEADING = "SGLT2 inhibitor erythrocytosis";

export const SGLT2_ERYTHROCYTOSIS_CAPTION = "Tap to enlarge.";

export const SGLT2_ERYTHROCYTOSIS_PEARL_JAK2 =
  "Before the JAK2 test, check to see if your patient is on an SGLT2 inhibitor.";

export const SGLT2_ERYTHROCYTOSIS_PEARL_HGB =
  "Median increase in Hgb was 2.5 g/dL in a series of 100 patients.";

export const SGLT2_ERYTHROCYTOSIS_DIFFERENTIAL_ITEM =
  "SGLT2 inhibitors (e.g., empagliflozin, dapagliflozin)";

export const SGLT2_ERYTHROCYTOSIS_ALT =
  "Clinical reference chart titled SGLT2 inhibitors and erythrocytosis. Empagliflozin (Jardiance) and dapagliflozin (Farxiga). An early rise in erythropoietin: SGLT2 inhibitors can stimulate the kidneys to release erythropoietin (EPO). The rise in EPO may be transient. Marrow makes more red cells: EPO stimulates erythroid precursors. Lower hepcidin can help release stored iron for hemoglobin synthesis. Hemoglobin and hematocrit rise: Red cell mass increases over weeks. Early plasma volume contraction can also raise the hematocrit. +0.60 g/dL: Mean hemoglobin difference vs controls. Meta-analysis of 85 randomized trials. Yang et al. JAMA 2026 (PMID 42925557). Empire HF (PMID 36377106).";

export const SGLT2_ERYTHROCYTOSIS_SEARCH = {
  id: SGLT2_ERYTHROCYTOSIS_ID,
  label: SGLT2_ERYTHROCYTOSIS_HEADING,
  path: `/anemia?tab=erythrocytosis#${SGLT2_ERYTHROCYTOSIS_ID}`,
  keywords: [
    "sglt2 inhibitor erythrocytosis",
    "sglt2 erythrocytosis",
    "sglt2i erythrocytosis",
    "empagliflozin erythrocytosis",
    "dapagliflozin erythrocytosis",
    "jardiance erythrocytosis",
    "farxiga erythrocytosis",
    "jak2 sglt2",
    "sglt2 jak2",
  ],
} as const;

export function isSglt2ErythrocytosisHash(hash: string) {
  return hash.replace("#", "") === SGLT2_ERYTHROCYTOSIS_ID;
}
