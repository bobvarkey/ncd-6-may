/** Figure metadata for the hyponatremia reference block. Teaching text is not added here. */

export const HYPONATREMIA_OSMOLALITY_VOLUME_ID = "hyponatremia-osmolality-volume-algorithm";
export const HYPONATREMIA_OSMOLALITY_VOLUME_HEADING =
  "Hyponatremia: serum osmolality and volume status approach";
export const HYPONATREMIA_OSMOLALITY_VOLUME_ALT =
  "Algorithm titled HYPONATREMIA. Serum osmolality branches into isotonic, hypotonic, and hypertonic hyponatremia. Normal osmolality (280–295 mOsm/kg) is isotonic hyponatremia from hyperproteinemia or hyperlipidemia (chylomicrons, triglycerides, rarely cholesterol). Low osmolality (< 280 mOsm/kg) is hypotonic hyponatremia, then classified by volume status. High osmolality (> 295 mOsm/kg) is hypertonic hyponatremia from hyperglycemia; mannitol, sorbitol, glycerol, or maltose; or radiocontrast agents. Hypotonic hypovolemic cases are split by urine sodium: U_Na+ < 10 mEq/L for extrarenal salt loss (dehydration, diarrhea, vomiting) and U_Na+ > 20 mEq/L for renal salt loss (diuretics, ACE inhibitors, nephropathies, mineralocorticoid deficiency, and cerebral sodium-wasting syndrome). The euvolemic list is SIADH, postoperative hyponatremia, hypothyroidism, psychogenic polydipsia, beer potomania, idiosyncratic drug reaction (thiazide diuretics, ACE inhibitors), endurance exercise, and adrenocorticotropin deficiency. Hypervolemic causes are edematous states: heart failure, liver disease, nephrotic syndrome (rare), and advanced kidney disease.";

export const HYPONATREMIA_ADH_DEPENDENT_ID = "hyponatremia-adh-dependent";
export const HYPONATREMIA_ADH_DEPENDENT_HEADING =
  "True hyponatremia: ADH-dependent vs ADH-independent";
export const HYPONATREMIA_ADH_DEPENDENT_ALT =
  "Algorithm titled true hyponatremia (low serum sodium, low serum osmolality), with the CanadiEM logo. It divides ADH-dependent causes (high urine osmolality, low urine output) from ADH-independent causes (low urine osmolality). ADH-dependent branches are hypovolemic (poor perfusion causes ADH release: thiazide diuretic induced, GI losses, burns or skin losses), hypervolemic (poor perfusion causes ADH release: heart failure, liver failure, nephrotic syndrome), and euvolemic (non-physiologic ADH release: SIADH, hypothyroidism, adrenal insufficiency). ADH-independent causes are tea and toast syndrome and beer drinkers potomania (low urine output due to low solute intake), psychogenic polydipsia (excessive water drinking in excess of maximum urine output), partially treated hyponatremia (correcting volume depletion, hypothyroidism, or adrenal insufficiency can result in spontaneous aquaresis), and kidney failure (low urine volume due to low GFR).";
export const HYPONATREMIA_ADH_DEPENDENT_CAPTION = "Source: CanadiEM";

export const HYPONATREMIA_OSMOLALITY_VOLUME_SEARCH = {
  id: HYPONATREMIA_OSMOLALITY_VOLUME_ID,
  label: HYPONATREMIA_OSMOLALITY_VOLUME_HEADING,
  path: `/hyponatremia#${HYPONATREMIA_OSMOLALITY_VOLUME_ID}`,
  keywords: [
    "hyponatremia",
    "serum osmolality",
    "volume status",
    "isotonic",
    "hypotonic",
    "hypertonic",
    "urine sodium",
    "siadh",
  ],
} as const;

export const HYPONATREMIA_ADH_DEPENDENT_SEARCH = {
  id: HYPONATREMIA_ADH_DEPENDENT_ID,
  label: HYPONATREMIA_ADH_DEPENDENT_HEADING,
  path: `/hyponatremia#${HYPONATREMIA_ADH_DEPENDENT_ID}`,
  keywords: [
    "hyponatremia",
    "true hyponatremia",
    "adh dependent",
    "adh independent",
    "canadiem",
    "siadh",
    "tea and toast",
    "beer potomania",
  ],
} as const;
