/**
 * Thrombocytosis for the generalist flowchart.
 * Clinical strings are copied verbatim from the supplied chart.
 * Do not reword, expand, or add thresholds that are not on the chart.
 */

import thrombocytosisGeneralistAlgorithmUrl from "@/assets/thrombocytosis-generalist-algorithm.jpg";

export const THROMBOCYTOSIS_ALGORITHM_ID = "thrombocytosis-algorithm";
export const THROMBOCYTOSIS_TAB = "thrombocytosis";
export const THROMBOCYTOSIS_PATH = `/anemia?tab=${THROMBOCYTOSIS_TAB}`;
export const THROMBOCYTOSIS_HASH_PATH = `${THROMBOCYTOSIS_PATH}#${THROMBOCYTOSIS_ALGORITHM_ID}`;

export const THROMBOCYTOSIS_HEADING = "Thrombocytosis";
export const THROMBOCYTOSIS_SRC = thrombocytosisGeneralistAlgorithmUrl;
export const THROMBOCYTOSIS_IMAGE_SHA256 =
  "6ef6947a5660679773a0b756a947f4fd296b57c8d826f1624c1c5e8b2bf1f0a1";
export const THROMBOCYTOSIS_IMAGE_PATH = "src/assets/thrombocytosis-generalist-algorithm.jpg";
export const THROMBOCYTOSIS_IMAGE_BYTES = 180863;

export const THROMBOCYTOSIS_ALT =
  "Thrombocytosis for the generalist: adults with platelets ≥450 × 10⁹/L.";

export const THROMBOCYTOSIS_CHART_TITLE = "Thrombocytosis for the generalist";
export const THROMBOCYTOSIS_CHART_SUBTITLE = "Adults with platelets ≥450 × 10⁹/L";

export const THROMBOCYTOSIS_EMERGENCY_HEADING = "Emergency assessment";
export const THROMBOCYTOSIS_EMERGENCY_POINTS = [
  "Acute thrombosis",
  "Major bleeding",
  "New focal neurologic deficit",
] as const;
export const THROMBOCYTOSIS_URGENT_REFERRAL = "Urgent hematology referral";
export const THROMBOCYTOSIS_URGENT_PLATELETS = "Platelets >1,000 × 10⁹/L";
export const THROMBOCYTOSIS_ASPIRIN_WARNING =
  "DO NOT START ASPIRIN RIGHT AWAY for the count alone.";
export const THROMBOCYTOSIS_ASPIRIN_FOLLOWUP = "Clarify the cause and bleeding risk first.";

export const THROMBOCYTOSIS_CONFIRM_HEADING = "Confirm the count";
export const THROMBOCYTOSIS_CONFIRM_POINTS = [
  "Review prior CBCs",
  "Repeat CBC with differential",
  "Review the blood smear",
] as const;

export const THROMBOCYTOSIS_AVWS_INTRO =
  "Very high platelets can cause bleeding from acquired von Willebrand syndrome.";
export const THROMBOCYTOSIS_AVWS_TESTING =
  "Test for unexplained bleeding at any count. Consider screening at ≥1,000 × 10⁹/L.";
export const THROMBOCYTOSIS_AVWS_LABS = [
  "VWF antigen",
  "Platelet-dependent VWF activity",
  "Factor VIII activity",
] as const;

export const THROMBOCYTOSIS_TRUE_QUESTION = "True thrombocytosis?";
export const THROMBOCYTOSIS_YES = "Yes";
export const THROMBOCYTOSIS_NO = "No";
export const THROMBOCYTOSIS_ASSESS_PARALLEL = "Assess both in parallel";
export const THROMBOCYTOSIS_RESOLVED = "Resolved or spurious. Stop workup.*";

export const THROMBOCYTOSIS_REACTIVE_HEADING = "Look for reactive causes";
export const THROMBOCYTOSIS_REACTIVE_CAUSES = [
  "Iron deficiency",
  "Blood loss",
  "Recent surgery",
  "Splenectomy",
  "Infection",
  "Inflammation",
  "Malignancy",
] as const;
export const THROMBOCYTOSIS_LAB_HEADING = "Laboratory workup";
export const THROMBOCYTOSIS_LABS = [
  "Ferritin",
  "Transferrin saturation",
  "CRP",
  "ESR",
] as const;

export const THROMBOCYTOSIS_CLONAL_HEADING = "Look for clues to a clonal disorder";
export const THROMBOCYTOSIS_CLONAL_CLUES = [
  "Prior thrombosis",
  "Splenomegaly",
  "Elevated hematocrit",
  "Basophilia",
  "Left shift",
  "Atypical blood smear",
] as const;
export const THROMBOCYTOSIS_REACTIVE_COEXIST = "A reactive cause can coexist with an MPN.";

export const THROMBOCYTOSIS_CLEAR_REACTIVE_QUESTION =
  "Clear reactive cause and no clonal clues?";
export const THROMBOCYTOSIS_ADDRESS_CAUSE = "Address the cause";
export const THROMBOCYTOSIS_REPEAT_CBC = "Repeat CBC after recovery.";
export const THROMBOCYTOSIS_NORMALIZES = "Normalizes";
export const THROMBOCYTOSIS_STOP_WORKUP = "Stop workup.*";
export const THROMBOCYTOSIS_PERSISTS = "Persists";

export const THROMBOCYTOSIS_REFER =
  "Refer to hematology for clonal clues or unexplained persistence";
export const THROMBOCYTOSIS_TEST_JAK2_BCR = "Test JAK2 V617F and BCR::ABL1.";
export const THROMBOCYTOSIS_TEST_CALR_MPL = "If JAK2 V617F is negative, test CALR and MPL.";

export const THROMBOCYTOSIS_BCR_POSITIVE = "BCR::ABL1 positive";
export const THROMBOCYTOSIS_BCR_ACTION = "Evaluate for chronic myeloid leukemia.";
export const THROMBOCYTOSIS_DRIVER_POSITIVE = "JAK2, CALR or MPL positive";
export const THROMBOCYTOSIS_DRIVER_ACTION = "Bone marrow biopsy to classify the myeloid neoplasm.";
export const THROMBOCYTOSIS_ALL_NEGATIVE = "All negative";
export const THROMBOCYTOSIS_ET_POSSIBLE = "ET is still possible.";
export const THROMBOCYTOSIS_NGS =
  "If suspicion remains high, perform bone marrow biopsy with myeloid NGS.";

export const THROMBOCYTOSIS_FOOTNOTE =
  "* If otherwise reassuring. ET = essential thrombocythemia. MPN = myeloproliferative neoplasm.";
export const THROMBOCYTOSIS_SOURCES =
  "Almanaseer et al. 2024 • UKHCDO / BSH 2024 • Godfrey et al. 2026";
export const THROMBOCYTOSIS_CREDIT = "PAPA HEME / 01";

export const THROMBOCYTOSIS_GALLERY_LABEL = "Thrombocytosis for the generalist";
export const THROMBOCYTOSIS_GALLERY_DESCRIPTION =
  "Thrombocytosis for the generalist — adults with platelets ≥450 × 10⁹/L, reactive versus clonal workup, JAK2 V617F, BCR::ABL1, CALR, and MPL";

export const THROMBOCYTOSIS_SEARCH = {
  id: THROMBOCYTOSIS_ALGORITHM_ID,
  label: THROMBOCYTOSIS_HEADING,
  path: THROMBOCYTOSIS_HASH_PATH,
  keywords: [
    "thrombocytosis",
    "thrombocythemia",
    "high platelets",
    "essential thrombocythemia",
    "ET",
    "MPN",
    "JAK2",
    "CALR",
    "MPL",
    "acquired von Willebrand",
    "acquired von Willebrand syndrome",
    "BCR::ABL1",
    "BCR-ABL1",
  ],
} as const;

export function isThrombocytosisAlgorithmHash(hash: string) {
  return hash.replace(/^#/, "") === THROMBOCYTOSIS_ALGORITHM_ID;
}
