/**
 * Maps every gallery image to the clinical section(s) that should expose it.
 * Tests use this list to catch orphan links and unmapped catalog entries.
 */

export type ImageSectionPlacement = {
  id: string;
  /** Human-readable sections that now surface this image. */
  sections: string[];
  /**
   * `linked` — a section hyperlink was added or already existed.
   * `inline` — the full image is already rendered immediately adjacent, so a
   *            duplicate gallery link is omitted.
   * `decorative` — hero/illustration art, not a clinical reference chart.
   */
  access: "linked" | "inline" | "decorative";
};

export const IMAGE_SECTION_MAP: ImageSectionPlacement[] = [
  { id: "semaglutide-vs-tirzepatide", sections: ["Diabetes Treatment · GLP-1 Guide", "GLP-1 Administration"], access: "linked" },
  { id: "dka-criteria", sections: ["Hyperglycemic Emergency", "Diabetes Treatment · DKA/HHS"], access: "linked" },
  { id: "dka-algorithm", sections: ["Hyperglycemic Emergency", "Diabetes Treatment · DKA/HHS"], access: "linked" },
  { id: "hhs-algorithm", sections: ["Hyperglycemic Emergency", "Diabetes Treatment · DKA/HHS"], access: "linked" },
  { id: "mixed-dka-hhs", sections: ["Hyperglycemic Emergency", "Diabetes Treatment · DKA/HHS"], access: "linked" },
  { id: "dka-clinical-essentials", sections: ["Hyperglycemic Emergency", "Diabetes Treatment · DKA/HHS"], access: "linked" },
  { id: "dka-diagnosing-glucose-under-250", sections: ["Hyperglycemic Emergency", "Diabetes Treatment · DKA/HHS"], access: "linked" },
  { id: "dka-resolution-check-blood-ketones", sections: ["Hyperglycemic Emergency", "Diabetes Treatment · DKA/HHS"], access: "linked" },
  { id: "insulins", sections: ["Insulin Guide"], access: "linked" },
  { id: "insulin-types-graph", sections: ["Insulin Guide"], access: "linked" },
  { id: "geriatric-syndromes", sections: ["Diabetes Treatment · Care Checklist"], access: "linked" },
  { id: "dm-types-reference", sections: ["Diabetes Overview"], access: "inline" },
  { id: "type-5-diabetes-update", sections: ["Diabetes Overview"], access: "inline" },
  { id: "obesity-glp1-checklist", sections: ["GLP-1 Administration", "Diabetes Treatment · GLP-1 Guide"], access: "linked" },
  { id: "diabetes-treatment-algorithm", sections: ["Diabetes Treatment · Algorithm"], access: "linked" },
  { id: "diabetes-treatment-algorithm-v2", sections: ["Diabetes Treatment · Algorithm", "T2D Treatment Algorithm"], access: "linked" },

  { id: "htn-algorithm-steps", sections: ["Hypertension Treatment · Algorithm", "Hypertension Assessment"], access: "linked" },
  { id: "htn-comorbidity-matrix", sections: ["Hypertension Treatment · Algorithm", "Hypertension Assessment"], access: "linked" },
  { id: "htn-rx", sections: ["HTN Medication Guide"], access: "linked" },
  { id: "beta-blocker-selection", sections: ["HTN Medication Guide"], access: "inline" },
  { id: "haaland-mnemonic", sections: ["Secondary HTN Evaluation"], access: "linked" },
  { id: "primary-aldosteronism-reference", sections: ["Secondary HTN"], access: "inline" },
  { id: "mra-pocket-card", sections: ["HTN Medication Guide"], access: "linked" },
  { id: "tamp-dcmi", sections: ["Hypertension Treatment · Resistant HTN"], access: "linked" },
  { id: "ada-2027-htn-diabetes", sections: ["Hypertension Overview · Target Blood Pressure Guidelines"], access: "inline" },

  { id: "lipids-infographic", sections: ["Lipids Overview"], access: "linked" },
  { id: "ascvd-risk-stratification", sections: ["Lipids Assessment"], access: "linked" },
  { id: "subclinical-atherosclerosis", sections: ["Lipids Assessment"], access: "inline" },
  { id: "hypertriglyceridemia-algorithm", sections: ["Lipids Assessment"], access: "linked" },
  { id: "hypertriglyceridemia-cac", sections: ["Lipids Assessment"], access: "linked" },
  { id: "cacs-risk-stratification", sections: ["Lipids Assessment"], access: "linked" },
  { id: "cacs-risk-targets", sections: ["Lipids Assessment"], access: "linked" },
  { id: "diabetes-lipid-algorithm", sections: ["Lipids Assessment"], access: "linked" },
  { id: "acs-lipid-algorithm", sections: ["Lipids Assessment"], access: "linked" },
  { id: "lai-treatment-algorithm", sections: ["Lipids Assessment"], access: "linked" },
  { id: "lipid-goals-by-risk", sections: ["Lipids Assessment"], access: "linked" },
  { id: "cv-risk-measures", sections: ["Lipid Panel"], access: "inline" },
  { id: "lipid-panel-decoded", sections: ["Lipid Panel", "Lipids Overview"], access: "linked" },
  { id: "lipoprotein-particles", sections: ["Lipid Panel"], access: "inline" },
  { id: "lipids-gemini-infographic", sections: ["Lipid Panel"], access: "inline" },
  { id: "cpr-framework", sections: ["Lipid Panel"], access: "inline" },
  { id: "lipid-target-guide", sections: ["Lipids", "ASCVD Risk"], access: "linked" },

  { id: "bleed-algorithm", sections: ["Anemia · Bleeding/Clotting"], access: "linked" },
  { id: "thrombosis-algorithm", sections: ["Anemia · Bleeding/Clotting"], access: "linked" },
  { id: "dic-isth-score", sections: ["Anemia · Bleeding/Clotting"], access: "linked" },
  { id: "anticoagulation-reference", sections: ["Anemia · Bleeding/Clotting", "Anemia · Anticoagulants"], access: "linked" },
  { id: "iron-profile-story", sections: ["Anemia · Iron interpretation"], access: "inline" },
  { id: "thrombocytopenia-algorithm", sections: ["Anemia · Thrombocytopenia"], access: "linked" },
  { id: "anemia-classification-mnemonic", sections: ["Anemia Evaluator"], access: "linked" },
  { id: "ferritin-tsat-thresholds", sections: ["Anemia · Iron Therapy"], access: "linked" },
  { id: "iron-transport-hepcidin", sections: ["Anemia · Iron Therapy"], access: "linked" },
  { id: "iron-ice-cream-analogy", sections: ["Anemia · Iron Therapy"], access: "linked" },
  { id: "iron-deficiency-stages", sections: ["Anemia · Iron Therapy"], access: "linked" },
  { id: "rls-iron-algorithm-1", sections: ["Anemia · Iron Therapy"], access: "linked" },
  { id: "rls-iron-algorithm-2", sections: ["Anemia · Iron Therapy"], access: "linked" },
  { id: "rls-iron-treatment-combined", sections: ["Anemia · Iron Therapy"], access: "linked" },
  { id: "fcm-hypophosphatemia", sections: ["Anemia · Iron Therapy", "FCM Hypophosphatemia"], access: "linked" },

  { id: "hyperthyroidism-algorithm", sections: ["Thyroid Calculator"], access: "linked" },
  { id: "subclinical-hyperthyroidism", sections: ["Thyroid Calculator"], access: "inline" },
  { id: "pmos-dx-eval", sections: ["Women's Health", "PCOS", "Lipid Panel"], access: "linked" },
  { id: "hrt-algorithm", sections: ["Women's Health"], access: "linked" },

  { id: "vitamin-d", sections: ["Vitamin D"], access: "linked" },
  { id: "constipation-definition", sections: ["Constipation"], access: "inline" },
  { id: "constipation-management", sections: ["Constipation"], access: "inline" },
  { id: "masld-overview", sections: ["Liver Mini App"], access: "linked" },
  { id: "fatigue-flowchart", sections: ["Fatigue"], access: "linked" },
  { id: "anticoagulation-cheatsheet", sections: ["Liver Mini App"], access: "linked" },
  { id: "doctor-monitors", sections: ["Landing Page"], access: "decorative" },
  { id: "vitamin-d-chart", sections: ["Vitamin D"], access: "linked" },
  { id: "standard-drink-guide", sections: ["Liver Mini App"], access: "linked" },
  { id: "frailty-cfs-scale", sections: ["Frailty Calculator", "Geriatrics · Frailty"], access: "linked" },
  { id: "frailty-scale-chart", sections: ["Frailty Calculator", "Geriatrics · Frailty"], access: "linked" },
  { id: "frailty-questionnaire", sections: ["Frailty Calculator", "Geriatrics · Frailty"], access: "inline" },
  { id: "hero-doctor", sections: ["Lipid Panel"], access: "decorative" },
  { id: "mallampati-score", sections: ["Perioperative Tools"], access: "inline" },

  { id: "antibiotic-spectrum-map", sections: ["Infections"], access: "linked" },
  { id: "acute-diarrhoea-classification", sections: ["Acute Diarrhoea"], access: "linked" },
  { id: "food-poisoning-poster", sections: ["Food Poisoning", "Acute Diarrhoea"], access: "linked" },
  { id: "food-poisoning-poster-2", sections: ["Food Poisoning"], access: "linked" },
  { id: "food-poisoning-algorithm", sections: ["Food Poisoning", "Acute Diarrhoea"], access: "linked" },
  { id: "vaccines-live-vs-inactivated", sections: ["Adult Vaccinations"], access: "inline" },
  { id: "vaccines-before-biologic", sections: ["Adult Vaccinations"], access: "linked" },

  { id: "kdigo-2026-aki-akd-guideline", sections: ["AKI / AKD Mini App"], access: "linked" },
  { id: "fst-infographic", sections: ["AKI Criteria"], access: "linked" },
  { id: "kdigo-staging-reference", sections: ["CKD Guideline", "AKI / AKD Mini App", "KDIGO Staging"], access: "linked" },
  { id: "nice-ckd-algorithm", sections: ["CKD Guideline"], access: "linked" },
  { id: "antibiotics-spectrum", sections: ["Infections"], access: "inline" },

  { id: "hemolytic-anemia-algorithm", sections: ["Anemia Evaluator"], access: "linked" },
  { id: "anemia-algorithm", sections: ["Anemia Evaluator"], access: "linked" },
  { id: "essential-thrombocythemia-algorithm", sections: ["Anemia Evaluator"], access: "linked" },
  { id: "polycythemia-vera-algorithm", sections: ["Anemia Evaluator"], access: "linked" },
  { id: "erythrocytosis-approach", sections: ["Anemia · Erythrocytosis / PV"], access: "linked" },
  { id: "erythrocytosis-molecular-key", sections: ["Anemia · Erythrocytosis / PV"], access: "linked" },
  { id: "erythrocytosis-jak2-exon12", sections: ["Anemia · Erythrocytosis / PV"], access: "linked" },
  { id: "erythrocytosis-mpn-mutations", sections: ["Anemia · Erythrocytosis / PV"], access: "linked" },
  { id: "erythrocytosis-pv-vs-secondary", sections: ["Anemia · Erythrocytosis / PV"], access: "linked" },
  { id: "erythrocytosis-management", sections: ["Anemia · Erythrocytosis / PV"], access: "linked" },
  { id: "et-ipset-algorithm", sections: ["Anemia · Erythrocytosis / PV"], access: "linked" },
  { id: "pv-treatment-algorithm", sections: ["Anemia · Erythrocytosis / PV"], access: "linked" },

  { id: "structured-hypercortisolism-screen", sections: ["Diabetes Treatment", "Secondary HTN", "Obesity", "Geriatrics"], access: "linked" },
  { id: "osteoporosis-treatment-approach", sections: ["Vitamin D · Osteoporosis"], access: "linked" },
  { id: "bisphosphonates-criteria", sections: ["Vitamin D · Osteoporosis"], access: "linked" },
  { id: "fragility-fracture-first-line-v2", sections: ["Vitamin D · Osteoporosis"], access: "linked" },
  { id: "osteoporosis-summary", sections: ["Bone Health · Summary"], access: "inline" },
  { id: "osteoporosis-algorithm", sections: ["Bone Health", "Vitamin D", "Geriatrics · Fractures"], access: "linked" },
  { id: "fragility-fracture-management-guide", sections: ["Vitamin D", "Bone Health", "Geriatrics · Fractures"], access: "linked" },
  { id: "osteoporosis-algorithm-flowchart-v3", sections: ["Osteoporosis v3", "Vitamin D", "Geriatrics · Fractures"], access: "linked" },

  { id: "bladder-pharmacology", sections: ["Bladder & Urology"], access: "linked" },
  { id: "eosinophilia-algorithm", sections: ["Anemia · Eosinophilia"], access: "linked" },
  { id: "sglt2-erythrocytosis", sections: ["Anemia · Erythrocytosis / PV"], access: "linked" },
  { id: "sglt2-synergistic-erythrocytosis", sections: ["Anemia · Erythrocytosis / PV"], access: "linked" },
  { id: "hyperferritinemia-approach", sections: ["Anemia · Iron Calculator"], access: "linked" },
  { id: "tma-algorithm", sections: ["Anemia · Thrombotic microangiopathy"], access: "linked" },
  { id: "thrombocytosis-algorithm", sections: ["Anemia · Thrombocytosis"], access: "linked" },
];

export const LINKED_GALLERY_IMAGE_IDS = IMAGE_SECTION_MAP.filter((entry) => entry.access === "linked").map(
  (entry) => entry.id,
);
