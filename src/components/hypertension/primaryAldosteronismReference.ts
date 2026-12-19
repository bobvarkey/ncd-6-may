import { useEffect } from "react";
import primaryAldosteronismReferenceUrl from "@/assets/primary-aldosteronism-reference.png";

export const PRIMARY_ALDOSTERONISM_REFERENCE_SRC = primaryAldosteronismReferenceUrl;

/** Anchor and copy for the supplied primary aldosteronism reference chart. */

export const PRIMARY_ALDOSTERONISM_REFERENCE_ID = "primary-aldosteronism-reference";

export const PRIMARY_ALDOSTERONISM_REFERENCE_HEADING =
  "Primary aldosteronism — Screening, ARR interpretation, treatment and monitoring";

export const PRIMARY_ALDOSTERONISM_REFERENCE_ALT =
  "Clinical reference chart titled Primary aldosteronism: Screening, ARR interpretation, treatment and monitoring. Initial investigations are plasma aldosterone concentration (PAC), plasma renin activity (PRA), aldosterone-to-renin ratio (ARR), and serum potassium and creatinine. Collect a morning sample with the patient seated, correct hypokalemia, and avoid dietary sodium restriction. A typical positive screen is PAC at least 10 ng/dL, PRA at most 1 ng/mL/h, and ARR greater than 20 (PAC divided by PRA); interpret all three together, using immunoassay PAC and PRA and local assay-specific cutoffs. Biochemical patterns: primary aldosteronism has suppressed renin with inappropriately elevated aldosterone; renovascular hypertension has high renin and high aldosterone; Liddle syndrome has low renin and low aldosterone. Suppressed renin with inappropriately high aldosterone is the hallmark, and a negative screen is repeated if suspicion remains high. Factors that lower the ARR and can cause a false negative are ACE inhibitors or ARBs, diuretics, mineralocorticoid receptor antagonists, and hypokalemia. Beta-blockers and clonidine raise the ARR and can cause a false positive. When washout is indicated and safe: spironolactone or eplerenone, amiloride or triamterene, and other diuretics for 4 weeks; ACE inhibitors or ARBs, and beta-blockers or clonidine, for 2 weeks. Alternative antihypertensives are verapamil SR, doxazosin, or hydralazine. Initial screening can usually proceed on treatment; maintain blood pressure control and avoid abrupt withdrawal of clonidine or beta-blockers. Lateralizing primary aldosteronism is treated with laparoscopic unilateral adrenalectomy if suitable; bilateral disease and nonsurgical patients receive mineralocorticoid receptor antagonist therapy. Typical oral starting doses are spironolactone 12.5–25 mg once daily and eplerenone 25 mg twice daily; spironolactone is generally preferred and eplerenone has fewer sex hormone-related adverse effects. Monitor blood pressure at each review; potassium and creatinine at baseline and early after starting or increasing the dose (for example within 1 week); and electrolytes, kidney function, and renin within 2–3 months, tailored to kidney function and hyperkalemia risk. If blood pressure remains uncontrolled and renin is suppressed, increase the mineralocorticoid receptor antagonist as tolerated to achieve a rise in renin. Watch for hyperkalemia and excessive eGFR decline; an early eGFR fall may reflect correction of hyperfiltration; spironolactone may cause gynecomastia and other sex hormone-related adverse effects. References: Adler GK et al. J Clin Endocrinol Metab. 2025;110:2453-2495. Vaidya A, Carey RM. J Clin Endocrinol Metab. 2020;105:3771-3783. Brown JM et al. Ann Intern Med. 2020;173:10-20.";

export const PRIMARY_ALDOSTERONISM_REFERENCE_CAPTION = "Tap to enlarge.";

export const PRIMARY_ALDOSTERONISM_REFERENCE_SEARCH = {
  id: PRIMARY_ALDOSTERONISM_REFERENCE_ID,
  label: PRIMARY_ALDOSTERONISM_REFERENCE_HEADING,
  path: `/hypertension/secondary-htn#${PRIMARY_ALDOSTERONISM_REFERENCE_ID}`,
  keywords: [
    "primary aldosteronism",
    "primary hyperaldosteronism",
    "aldosterone renin ratio",
    "arr",
    "pac",
    "plasma renin activity",
    "screening chart",
    "mra washout",
    "spironolactone",
    "eplerenone",
  ],
} as const;

/** Open the secondary-HTN workup tab that contains the chart when the URL hash targets it. */
export function useShowPrimaryAldosteronismReference(setActiveTab: (tab: string) => void) {
  useEffect(() => {
    const open = () => {
      if (window.location.hash.replace("#", "") !== PRIMARY_ALDOSTERONISM_REFERENCE_ID) return;
      setActiveTab("evaluation");
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [setActiveTab]);
}
