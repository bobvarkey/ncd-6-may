// Pheochromocytoma / paraganglioma (PPGL) terminology and diagnostic algorithm.
// The naming is stated once here so every hypertension surface says it identically.

/** Expanded form of the umbrella term, as supplied by the app owner. */
export const PPGL_NAMING =
  "Pheochromocytomas (PCC) and paragangliomas (PGL), referred to as PPGL";

/** Short label used for condition names, card headings and list entries. */
export const PPGL_LABEL = "Pheochromocytoma / paraganglioma (PPGL)";

/** What each abbreviation stands for. */
export const PPGL_ABBREVIATIONS = {
  PCC: "pheochromocytoma",
  PGL: "paraganglioma",
  PPGL: "pheochromocytoma and paraganglioma",
} as const;

/** Situations that prompt biochemical testing for PPGL. */
export const PPGL_TEST_TRIGGERS = [
  "Symptoms and signs",
  "Carriers (known genetic predisposition)",
  "Incidental imaging finding",
] as const;

export interface PpglTestBranch {
  /** Answer to the sampling-conditions question. */
  answer: "Yes" | "No";
  /** Test chosen for that answer. */
  test: string;
  /** Why that test is chosen. */
  note: string;
}

/**
 * Test choice depends on whether the sample can be taken under optimal
 * conditions for plasma metanephrines (supine rest, withdrawal of
 * confounding drugs — see src/lib/secondary-htn-sampling.ts).
 */
export const PPGL_TEST_QUESTION =
  "Optimal conditions for plasma metanephrines testing?";

export const PPGL_TEST_BRANCHES: PpglTestBranch[] = [
  {
    answer: "Yes",
    test: "Plasma metanephrines + 3MT (3-methoxytyramine)",
    note: "Preferred when the draw can be done under optimal conditions.",
  },
  {
    answer: "No",
    test: "24 h urine metanephrines",
    note: "Use when optimal conditions for the plasma draw cannot be met.",
  },
];

export interface PpglFoldChangeBand {
  /** Fold change above the upper limit of normal (ULN). */
  range: string;
  /** What the value means. */
  outcome: string;
  /** Next action. */
  action: string;
  /** Tailwind tone classes for the band. */
  tone: string;
}

/** Interpretation of the result as a fold change above the upper limit of normal. */
export const PPGL_FOLD_CHANGE_BANDS: PpglFoldChangeBand[] = [
  {
    range: "Below 1× ULN",
    outcome: "PPGL unlikely",
    action: "No further PPGL testing unless suspicion stays high.",
    tone: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600",
  },
  {
    range: "1–2× ULN",
    outcome: "Equivocal",
    action: "Clonidine suppression test — negative favours PPGL unlikely, positive proceeds to imaging.",
    tone: "border-amber-500/30 bg-amber-500/10 text-amber-600",
  },
  {
    range: "Above 2× ULN",
    outcome: "Proceed to imaging",
    action: "Move directly to anatomical imaging.",
    tone: "border-red-500/30 bg-red-500/10 text-red-600",
  },
];

export const PPGL_IMAGING = {
  anatomical: "Anatomical imaging — CT/MRI with contrast",
  functionalTrigger: "Certain genotypes, metastasis suspicion",
  functional: [
    "64Cu/68Ga-DOTATATE",
    "18F-DOPA",
    "18F-FDG",
    "123I-MIBG",
  ] as const,
} as const;

/** Limits of the fold-change reading, from the same algorithm. */
export const PPGL_LIMITATIONS = [
  "A value below 1× ULN does not exclude PPGL outright — false negatives occur, so clinical suspicion still decides.",
  "A value above 2× ULN can be a false positive; clonidine suppression helps before imaging.",
];
