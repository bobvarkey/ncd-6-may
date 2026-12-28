/**
 * Hyperferritinemia approach chart supplied by Dr Boby Varkey.
 * Clinical strings are transcribed from the image. Do not add claims,
 * thresholds, or citations that are not on the chart.
 * Men with a TSAT of 45–50% are assigned to neither branch on the image;
 * that gap is left as shown.
 */

import hyperferritinemiaApproachUrl from "@/assets/hyperferritinemia-approach.jpg";

export const HYPERFERRITINEMIA_APPROACH_SRC = hyperferritinemiaApproachUrl;

export const HYPERFERRITINEMIA_APPROACH_ID = "hyperferritinemia-approach";

export const HYPERFERRITINEMIA_APPROACH_HEADING = "High ferritin evaluation";

export const HYPERFERRITINEMIA_APPROACH_IMAGE_TITLE = "Approach to Hyperferritinemia";

export const HYPERFERRITINEMIA_APPROACH_HOVER =
  "An elevated ferritin does NOT automatically mean iron overload. Always interpret Ferritin alongside TSAT and the clinical context.";

export const HYPERFERRITINEMIA_APPROACH_IMAGE_SHA256 =
  "115ace9e1711514d63cc03e93116a6b3ed1e159202de27759132a679599c6035";

export const HYPERFERRITINEMIA_APPROACH_IMAGE_PATH =
  "src/assets/hyperferritinemia-approach.jpg";

export const HYPERFERRITINEMIA_STEP1_HEADING = "1. Is serum Ferritin elevated?";

export const HYPERFERRITINEMIA_STEP1_POINTS = [
  "Females: >200 ng/mL",
  "Males: >300 ng/mL",
  "Remember: Ferritin is an acute-phase reactant, NOT a specific marker of iron overload.",
] as const;

export const HYPERFERRITINEMIA_STEP2_HEADING = "2. Check Transferrin Saturation (TSAT)";

export const HYPERFERRITINEMIA_ELEVATED_TSAT_HEADING =
  "Elevated TSAT: >45% in females, >50% in males (EASL)";

export const HYPERFERRITINEMIA_ELEVATED_TSAT_POINTS = [
  "Consider hereditary hemochromatosis.",
  "HFE genotyping (particularly in individuals of European ancestry).",
  "If HFE C282Y homozygosity is absent, consider liver MRI for iron quantification and investigate secondary causes.",
] as const;

export const HYPERFERRITINEMIA_TSAT_UNDER_45_HEADING = "TSAT <45%";

export const HYPERFERRITINEMIA_TSAT_UNDER_45_LEAD =
  "Iron overload is generally unlikely. Investigate alternative causes:";

export const HYPERFERRITINEMIA_TSAT_UNDER_45_CAUSES = [
  "Inflammation and infection",
  "Alcohol excess",
  "Metabolic syndrome and MASLD",
  "Hemolytic and other hematological disorders",
  "Malignancy",
  "Chronic liver disease",
  "Renal disease",
] as const;

export const HYPERFERRITINEMIA_STEP3_HEADING = "3. When is MRI indicated?";

export const HYPERFERRITINEMIA_STEP3_LEAD = "Consider liver MRI (R2*/T2*) when:";

export const HYPERFERRITINEMIA_STEP3_POINTS = [
  "Biochemical iron overload remains unexplained.",
  "HFE testing is inconclusive.",
  "Confirmation and quantification of hepatic iron overload are needed.",
] as const;

export const HYPERFERRITINEMIA_PEARL_HEADING = "Clinical Pearl";

export const HYPERFERRITINEMIA_PEARL_POINTS = [
  "An elevated ferritin does NOT automatically mean iron overload.",
  "Always interpret Ferritin alongside TSAT and the clinical context.",
] as const;

export const HYPERFERRITINEMIA_APPROACH_ALT =
  "Approach to Hyperferritinemia chart: serum ferritin thresholds, TSAT branches, liver MRI indications, and the clinical pearl that high ferritin is not automatically iron overload.";

export const HYPERFERRITINEMIA_APPROACH_GALLERY_LABEL = "Approach to Hyperferritinemia";

export const HYPERFERRITINEMIA_APPROACH_GALLERY_DESCRIPTION =
  "Approach to hyperferritinemia — ferritin thresholds, TSAT branches, liver MRI indications, and interpretation with TSAT and clinical context";

export const HYPERFERRITINEMIA_APPROACH_SEARCH = {
  id: HYPERFERRITINEMIA_APPROACH_ID,
  label: HYPERFERRITINEMIA_APPROACH_IMAGE_TITLE,
  path: `/anemia?tab=iron#${HYPERFERRITINEMIA_APPROACH_ID}`,
  keywords: [
    "hyperferritinemia",
    "approach to hyperferritinemia",
    "high ferritin evaluation",
    "high ferritin",
    "hyperferritinaemia",
    "elevated ferritin",
    "ferritin tsat hyperferritinemia",
  ],
} as const;

export function isHyperferritinemiaApproachHash(hash: string) {
  return hash.replace(/^#/, "") === HYPERFERRITINEMIA_APPROACH_ID;
}
