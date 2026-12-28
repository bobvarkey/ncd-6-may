/**
 * Thrombotic microangiopathy flowchart.
 * Clinical strings are copied verbatim from the supplied chart.
 * Do not reword, expand, or add thresholds that are not on the chart.
 * Table 5 is named on the chart and is not shown on this image.
 */

import tmaDiagnosticAlgorithmUrl from "@/assets/tma-diagnostic-algorithm.jpg";

export const TMA_ALGORITHM_ID = "tma-algorithm";
export const TMA_TAB = "tma";
export const TMA_PATH = `/anemia?tab=${TMA_TAB}`;
export const TMA_HASH_PATH = `${TMA_PATH}#${TMA_ALGORITHM_ID}`;

export const TMA_HEADING = "Thrombotic microangiopathy";
export const TMA_SRC = tmaDiagnosticAlgorithmUrl;
export const TMA_IMAGE_SHA256 =
  "929169a0c7e5571d59589a530df58788a5d4382d857ed12356b491b351f448a6";
export const TMA_IMAGE_PATH = "src/assets/tma-diagnostic-algorithm.jpg";
export const TMA_IMAGE_BYTES = 265276;

export const TMA_ALT =
  "Thrombotic microangiopathy flowchart: Recognize TMA, urgent ADAMTS13 testing, TTP, non-complement causes, and complement-mediated aHUS.";

export const TMA_RECOGNIZE = "Recognize TMA";

export const TMA_LABS = [
  "↓ HB",
  "↓ Platelets",
  "MAHA",
  "↑ LDH",
  "↓ Haptoglobin",
  "AKI",
] as const;

export const TMA_DIC = "DIC";
export const TMA_DIC_DETAIL = "Abnormal coagulation";

export const TMA_SUPPORTIVE_HEADING = "Supportive management";
export const TMA_SUPPORTIVE_POINTS = [
  "Fluid management",
  "If indicated",
  "Judicious packed red blood cell transfusion",
  "Renal replacement therapy",
  "Intensive care unit admission",
  "Avoid platelet transfusion if possible",
] as const;

export const TMA_INITIAL_HEADING = "Initial assessment: time critical";
export const TMA_INITIAL_POINTS = [
  "Could it be TTP?",
  "Urgent test for ADAMTS13 activity",
] as const;

export const TMA_PENDING_HEADING = "Start treatment pending result:";
export const TMA_PENDING_POINTS = [
  "Supportive management",
  "Adults: Institute PE",
  "Children: Consider eculizumab first-line",
] as const;

export const TMA_TTP = "TTP";
export const TMA_TTP_DETAIL = "ADAMTS13 <10%";
export const TMA_TTP_TREATMENT = ["Supportive", "PE +/- Immunosuppression"] as const;

export const TMA_ADAMTS13_EXCLUDES = "ADAMTS13 >10% excludes TTP";

export const TMA_NON_COMPLEMENT_QUESTION =
  "Does the available evidence identify a possible non complement aetiology?";

export const TMA_YES_HEADING = "Yes";
export const TMA_YES_POINTS = [
  "Confirm diagnosis",
  "Adults: Stop PE",
  "Children: Stop eculizumab",
] as const;

export const TMA_NO_HEADING = "No";
export const TMA_NO_POINTS = [
  "Adults: Stop PE, start eculizumab",
  "Children: Continue/start eculizumab",
] as const;
export const TMA_EXCLUDE_DIFFERENTIAL = "Exclude differential diagnosis";

export const TMA_NON_COMPLEMENT_CAUSES = [
  {
    title: "STEC-HUS",
    details: ["Stx detection:", "culture, serology, PCR"],
    treatment: ["Supportive"],
  },
  {
    title: "Pneumococcal HUS",
    details: ["Bacterial culture, urinary Ag", "+ ve Coombs. T-Ag + ve"],
    treatment: ["Supportive; treat infection"],
  },
  {
    title: "HIV",
    details: [],
    treatment: ["Supportive; treat infection"],
  },
  {
    title: "Other infections",
    details: ["Cultures and serology"],
    treatment: [
      "Supportive; treat infection",
      "Consider infectious trigger of complement mediated aHUS and and review need for eculizumab",
    ],
  },
  {
    title: "Drug induced TMA",
    details: ["Causative drug (see Table 5)"],
    treatment: ["Supportive; drug withdrawal"],
  },
  {
    title: "Severe hypertension TMA",
    details: ["History", "ECG, echocardiogram"],
    treatment: ["Supportive", "Treat hypertension"],
  },
  {
    title: "Autoimmune disease associated TMA",
    details: [
      "SLE: ANA, anti-ds DNA",
      "CAPS: Anti-phospholipid",
      "SRC: Anti-Scl70, ACA",
      "RNA polymerase III",
    ],
    treatment: [
      "Supportive",
      "Specific treatment of underlying disease",
      "SRC: ACEI",
    ],
  },
  {
    title: "Glomerular disease associated TMA",
    details: ["Biopsy: IgA nephropathy, AAV, FSGS, MN, MPGN/C3G"],
    treatment: ["Supportive", "Specific treatment of underlying condition"],
  },
  {
    title: "BMT TMA",
    details: [],
    treatment: ["Supportive"],
  },
  {
    title: "De novo TMA post solid organ transplant (not complement mediated)",
    details: [],
    treatment: [
      "Supportive",
      "Address precipitating factors e.g. rejection, infections, drugs",
    ],
  },
  {
    title: "Malignancy associated TMA",
    details: [],
    treatment: ["Supportive", "Drug withdrawal if appropriate"],
  },
  {
    title: "Cobalamin C deficiency TMA",
    details: [
      "↑ Homocysteine; ↓ Methionine",
      "↑ Methyl-malonic acid",
      "MMACHC genetics",
    ],
    treatment: ["Supportive", "Hydroxycobalamin and betaine"],
  },
  {
    title: "DGKE TMA",
    details: [],
    treatment: ["Supportive"],
  },
] as const;

export const TMA_COMPLEMENT_AHUS = "Complement mediated aHUS";
export const TMA_PREGNANCY_AHUS = "Pregnancy associated aHUS";
export const TMA_POST_TRANSPLANT_AHUS = "Post renal transplant aHUS";
export const TMA_ECULIZUMAB = "Eculizumab";

export const TMA_COMPLEMENT_PREDISPOSITION_HEADING =
  "Identify complement predisposition";
export const TMA_COMPLEMENT_PREDISPOSITION = [
  "C3, C4, FH, FI",
  "Anti-FH Ab",
  "CD46 FACS",
  "CFH, CFI, CD46, C3, CFB genetics",
] as const;

export const TMA_COMPLEMENT_FOOTNOTE =
  "Full complement evaluation is appropriate in infection associated and secondary TMAs in some circumstances";

export const TMA_GALLERY_LABEL = "Thrombotic microangiopathy flowchart";
export const TMA_GALLERY_DESCRIPTION =
  "Thrombotic microangiopathy flowchart — Recognize TMA, urgent ADAMTS13 testing, TTP, non-complement causes, and complement-mediated aHUS";

export const TMA_SEARCH = {
  id: TMA_ALGORITHM_ID,
  label: TMA_HEADING,
  path: TMA_HASH_PATH,
  keywords: [
    "tma",
    "thrombotic microangiopathy",
    "ttp",
    "hus",
    "ahus",
    "aHUS",
    "adamts13",
    "ADAMTS13",
    "eculizumab",
    "maha",
    "stec-hus",
    "complement mediated ahus",
  ],
} as const;

export function isTmaAlgorithmHash(hash: string) {
  return hash.replace(/^#/, "") === TMA_ALGORITHM_ID;
}
