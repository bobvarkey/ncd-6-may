export const RESISTANT_HTN_ADD_ON_ID = "resistant-htn-add-on-algorithm";
export const RESISTANT_HTN_ADD_ON_HEADING = "Add-on drug selection after triple therapy";
export const RESISTANT_HTN_ADD_ON_ALT =
  "Flowchart for add-on drug selection in resistant hypertension. If blood pressure remains at least 130/80 mm Hg despite maximally tolerated doses of an ACE inhibitor or ARB, a calcium-channel blocker, and a thiazide or thiazide-like diuretic, optimized with long-acting agents, higher-potency agents, and single-pill combinations, add a mineralocorticoid-receptor antagonist (MRA). Four branches follow: add a beta-blocker if there is a contraindication to an MRA or a compelling indication such as heart failure, prior myocardial infarction, or atrial fibrillation; add an alpha-blocker if beta-blockers are contraindicated or not well tolerated; add other diuretics if the patient is volume overloaded despite a maximally tolerated thiazide or thiazide-like diuretic, with or without an MRA; or consider aldosterone synthase inhibitors, alpha antagonists, central alpha antagonists, endothelin receptor antagonists, potassium-sparing diuretics, or vasodilators if other classes are contraindicated or not well tolerated, or if blood pressure remains refractory after other classes have been added.";

export const RESISTANT_HTN_ADD_ON_SEARCH = {
  id: RESISTANT_HTN_ADD_ON_ID,
  label: RESISTANT_HTN_ADD_ON_HEADING,
  path: `/hypertension/treatment#${RESISTANT_HTN_ADD_ON_ID}`,
  keywords: [
    "add-on",
    "add on drug",
    "triple therapy",
    "resistant hypertension algorithm",
    "mra",
    "mineralocorticoid",
    "alpha-blockers",
    "aldosterone synthase",
    "endothelin",
  ],
} as const;
