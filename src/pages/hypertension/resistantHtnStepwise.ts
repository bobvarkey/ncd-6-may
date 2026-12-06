export const RESISTANT_HTN_STEPWISE_ID = "resistant-htn-stepwise";
export const RESISTANT_HTN_STEPWISE_HEADING = "Stepwise therapy for resistant hypertension";
export const RESISTANT_HTN_STEPWISE_ALT =
  "Infographic titled Stepwise therapy for resistant hypertension for adult outpatient treatment. It shows checks before escalation, two treatment rules, then steps to confirm resistance, optimize triple therapy, add spironolactone or an alternative mineralocorticoid-receptor antagonist, tailor the next drug, and consider specialist add-on medicines. Sources listed include the AHA/ACC 2025 hypertension guideline and related statements.";

export const RESISTANT_HTN_STEPWISE_SEARCH = {
  id: RESISTANT_HTN_STEPWISE_ID,
  label: RESISTANT_HTN_STEPWISE_HEADING,
  path: `/hypertension/treatment#${RESISTANT_HTN_STEPWISE_ID}`,
  keywords: [
    "resistant hypertension",
    "stepwise therapy",
    "tamp-dcmi",
    "resistant htn",
    "spironolactone",
    "baxdrostat",
  ],
} as const;
