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
  "Obtain morning seated samples. Repeat equivocal or clinically discordant results on another day after appropriate clinician-directed medication adjustment when safe and feasible.",
] as const;

export const ARR_MEDICATION_STRATEGIES = [
  {
    name: "No drug withdrawal",
    detail: "Screen on current treatment when withdrawal is unsafe or impractical. Interpret medication effects: a negative result may be falsely negative with moderate/high clinical suspicion; a positive result on a beta-blocker or central α₂ agonist may be falsely positive. Repeat with an adjusted regimen when appropriate.",
  },
  {
    name: "Minimal withdrawal",
    detail: "If safe, stop MRAs (spironolactone/eplerenone) and ENaC inhibitors (amiloride/triamterene) for 4 weeks, and beta-blockers and centrally acting α₂ agonists for 2 weeks before testing. Use low-interference substitutes as needed. Consider full withdrawal if a negative screen remains discordant with moderate/high suspicion.",
  },
  {
    name: "Full withdrawal",
    detail: "If safe and feasible, stop MRAs, ENaC inhibitors and other diuretics for 4 weeks; stop beta-blockers, ACE inhibitors, ARBs, dihydropyridine calcium-channel blockers, centrally acting α₂ agonists and SGLT2 inhibitors for 2 weeks. Maintain blood-pressure control with suitable substitutes and repeat testing when indicated.",
  },
] as const;

// Adult oral substitution examples from Australian Prescriber 2021, Table 3.
// These are reference starting doses, not individualized prescribing or maximum doses.
export const ARR_SUBSTITUTE_DOSES = [
  { name: "Verapamil SR", dose: "180 mg orally once daily", note: "Non-dihydropyridine calcium-channel blocker. Check the SR formulation and contraindications; monitor blood pressure and pulse." },
  { name: "Prazosin (α₁ blocker)", dose: "0.5 mg orally twice daily", note: "Start low and titrate under supervision; monitor for postural hypotension." },
  { name: "Hydralazine", dose: "12.5 mg orally twice daily", note: "Monitor blood pressure and pulse. The 2025 guideline advises a suitable negative chronotropic agent, such as verapamil SR, to limit reflex tachycardia when appropriate." },
  { name: "Moxonidine", dose: "200 micrograms (0.2 mg) orally once daily", note: "Listed as a substitute in the 2025 guideline. The ARR substitution reference uses bedtime dosing; the Physiotens label starts in the morning—follow local product information and clinician advice. Check renal function and pulse. The cited label contraindicates severe heart failure, GFR below 30 mL/min, resting pulse below 50/min, sick sinus/sino-atrial block and second- or third-degree AV block. Titrate and withdraw gradually under supervision." },
] as const;

export const ARR_SCREENING_PEARL = "The 2025 Endocrine Society guideline supports no drug withdrawal, minimal withdrawal or full withdrawal according to safety, feasibility and clinical suspicion. Screening can proceed on treatment, but beta-blockers/central α₂ agonists may cause false positives and ACE inhibitors, ARBs, diuretics and MRAs may cause false negatives. Repeat equivocal or clinically discordant results after appropriate clinician-directed adjustment; do not stop medication abruptly.";

/** Full sentence used in clinical pearls and workup boxes. */
export const METANEPHRINE_SAMPLING_NOTE =
  `Fractionated metanephrines (which includes plasma free ${METANEPHRINE_ANALYTES[0]} and ${METANEPHRINE_ANALYTES[1]}) — ${METANEPHRINE_PATIENT_PREPARATION.join(" ")}`;
