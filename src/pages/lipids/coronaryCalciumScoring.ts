export const CORONARY_CALCIUM_SCORING_ID = "coronary-calcium-scoring";
export const CORONARY_CALCIUM_SCORING_HEADING = "Coronary calcium scoring";
export const CORONARY_CALCIUM_SCORING_ALT =
  "Infographic titled Cardiac computed tomography angiography (CCTA) and coronary calcium scoring, in four panels: coronary artery calcium (CAC) Agatston score categories and clinical risk from a non-contrast cardiac CT; pre-scan preparation and ECG gating, including beta-blockers, sublingual nitroglycerin, and prospective versus retrospective gating; CAD-RADS 2.0 stenosis grading from 0 to 5 with high-risk plaque features; and clinical indications, relative contraindications, and risk modifiers.";

export const CORONARY_CALCIUM_SCORING_SEARCH = {
  id: CORONARY_CALCIUM_SCORING_ID,
  label: CORONARY_CALCIUM_SCORING_HEADING,
  path: `/lipids/overview#${CORONARY_CALCIUM_SCORING_ID}`,
  keywords: [
    "coronary calcium",
    "calcium scoring",
    "cac",
    "ccta",
    "agatston",
    "cad-rads",
    "coronary artery calcium",
    "coronary ct",
  ],
} as const;
