// Sampling conditions for secondary hypertension biochemical tests.
// Fractionated metanephrines = plasma free metanephrine + normetanephrine.

/** Analytes measured in a fractionated metanephrine test. */
export const METANEPHRINE_ANALYTES = ["metanephrine", "normetanephrine"] as const;

/** Minutes the patient must lie supine before the sample is drawn. */
export const SUPINE_REST_MINUTES = 30;

/** Lower-case clause for embedding in lists, table cells and workup strings. */
export const METANEPHRINE_SAMPLING_CLAUSE = `draw after at least ${SUPINE_REST_MINUTES} minutes of quiet, fully supine rest; draw while still supine and use supine reference ranges`;

export const METANEPHRINE_PATIENT_PREPARATION = [
  `Quiet, fully supine rest for at least ${SUPINE_REST_MINUTES} minutes. Draw while still supine and use supine reference ranges.`,
  "Avoid caffeine, nicotine, and strenuous exercise before sampling.",
  "Follow the lab’s fasting instructions, especially if 3-methoxytyramine is included.",
] as const;

export const ARR_PATIENT_PREPARATION = [
  "Draw aldosterone, renin, and potassium together in the morning.",
  "Many labs specify that the patient has been up for at least 2 hours, then seated quietly for 5–15 minutes.",
  "Avoid dietary sodium restriction for the preceding few days and correct hypokalaemia before testing when feasible, because low potassium can falsely lower aldosterone.",
] as const;

/** Full sentence used in clinical pearls and workup boxes. */
export const METANEPHRINE_SAMPLING_NOTE =
  `Fractionated metanephrines (which includes plasma free ${METANEPHRINE_ANALYTES[0]} and ${METANEPHRINE_ANALYTES[1]}) — ${METANEPHRINE_PATIENT_PREPARATION.join(" ")}`;
