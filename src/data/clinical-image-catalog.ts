/**
 * Shared clinical image catalog used by the Image Gallery and by in-section
 * hyperlinks. Keep entries in this file (not in ImageGallery.tsx) so deep-link
 * lookup does not pull the gallery page into every clinical route.
 *
 * Keep new gallery entries in catalog order. The three DKA clinical reference
 * charts sit after `mixed-dka-hhs`.
 */


import haalandMnemonic from "@/assets/haaland-mnemonic.png.asset.json";
import {
  PRIMARY_ALDOSTERONISM_REFERENCE_ID,
  PRIMARY_ALDOSTERONISM_REFERENCE_SRC,
} from "@/components/hypertension/primaryAldosteronismReference";
import subclinicalAtherosclerosis from "@/assets/subclinical-atherosclerosis.png.asset.json";
import {
  DKA_CLINICAL_REFERENCE_CHARTS,
  DKA_CLINICAL_REFERENCE_CHARTS_PATH,
  DKA_CLINICAL_REFERENCE_CHARTS_TREATMENT_PATH,
} from "@/components/diabetes/dkaClinicalReferenceCharts";
import {
  FCM_HYPOPHOSPHATEMIA_REFERENCE_GALLERY_DESCRIPTION,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_GALLERY_LABEL,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_ID,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_IRON_PATH,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_PAGE_PATH,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_PATH,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_SRC,
} from "@/pages/anemia/components/fcmHypophosphatemiaReference";
import {
  VACCINES_BEFORE_BIOLOGIC_GALLERY_DESCRIPTION,
  VACCINES_BEFORE_BIOLOGIC_GALLERY_LABEL,
  VACCINES_BEFORE_BIOLOGIC_ID,
  VACCINES_BEFORE_BIOLOGIC_PATH,
  VACCINES_BEFORE_BIOLOGIC_SRC,
} from "@/components/vaccines/vaccinesBeforeBiologicReference";
import {
  BLADDER_PHARMACOLOGY_REFERENCE_GALLERY_DESCRIPTION,
  BLADDER_PHARMACOLOGY_REFERENCE_GALLERY_LABEL,
  BLADDER_PHARMACOLOGY_REFERENCE_ID,
  BLADDER_PHARMACOLOGY_REFERENCE_PATH,
  BLADDER_PHARMACOLOGY_REFERENCE_SRC,
} from "@/components/bladder/bladderPharmacologyReference";
import {
  EOSINOPHILIA_ALGORITHM_ID,
  EOSINOPHILIA_HASH_PATH,
  EOSINOPHILIA_SRC,
} from "@/pages/anemia/components/eosinophiliaAlgorithm";
import {
  SGLT2_ERYTHROCYTOSIS_ID,
  SGLT2_ERYTHROCYTOSIS_SEARCH,
  SGLT2_ERYTHROCYTOSIS_SRC,
} from "@/pages/anemia/components/sglt2Erythrocytosis";
import {
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_GALLERY_DESCRIPTION,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_GALLERY_LABEL,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SEARCH,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SRC,
} from "@/pages/anemia/components/sglt2SynergisticErythrocytosis";
import {
  HYPERFERRITINEMIA_APPROACH_GALLERY_DESCRIPTION,
  HYPERFERRITINEMIA_APPROACH_GALLERY_LABEL,
  HYPERFERRITINEMIA_APPROACH_ID,
  HYPERFERRITINEMIA_APPROACH_SEARCH,
  HYPERFERRITINEMIA_APPROACH_SRC,
} from "@/pages/anemia/components/hyperferritinemiaApproach";
import {
  TMA_ALGORITHM_ID,
  TMA_GALLERY_DESCRIPTION,
  TMA_GALLERY_LABEL,
  TMA_HASH_PATH,
  TMA_HEADING,
  TMA_SRC,
} from "@/pages/anemia/components/tmaAlgorithm";
import {
  THROMBOCYTOSIS_ALGORITHM_ID,
  THROMBOCYTOSIS_GALLERY_DESCRIPTION,
  THROMBOCYTOSIS_GALLERY_LABEL,
  THROMBOCYTOSIS_HASH_PATH,
  THROMBOCYTOSIS_HEADING,
  THROMBOCYTOSIS_SRC,
} from "@/pages/anemia/components/thrombocytosisAlgorithm";

import kdigoAkiAkd from "@/assets/kdigo-2026-aki-akd-guideline.png.asset.json";
import antibioticsSpectrum from "@/assets/antibiotics-spectrum.jpeg.asset.json";
import acuteDiarrhoeaClassification from "@/assets/acute-diarrhoea-classification.jpg.asset.json";
import vitaminDProtocol from "@/assets/vitamin-d-protocol.png.asset.json";
import structuredHypercortisolism from "@/assets/structured-hypercortisolism-screen.jpg.asset.json";
import osteoporosisTreatment from "@/assets/osteoporosis-treatment-approach-2026.jpg.asset.json";

import additionalOsteoporosisAlgorithm from "@/assets/fragility-fracture-management-guide.jpg.asset.json";
import bisphosphonatesCriteria from "@/assets/bisphosphonates-criteria.png.asset.json";

import fragilityFractureFirstLineV2 from "@/assets/fragility-fracture-first-line-v2.jpg.asset.json";

import vaccinesLiveVsInactivated from "@/assets/vaccines-live-vs-inactivated.png.asset.json";
import ironProfileStory from "@/assets/iron-profile-story.png.asset.json";
import constipationDefinition from "@/assets/constipation-definition-causes.png.asset.json";
import constipationManagement from "@/assets/constipation-management.png.asset.json";
import masldOverview from "@/assets/masld-assessment-overview.png.asset.json";
import diabetesTreatmentAlgorithm from "@/assets/diabetes-treatment-algorithm.png.asset.json";
import tampDcmi from "@/assets/tamp-dcmi-resistant-htn.png.asset.json";
import ferritinTsatThresholds from "@/assets/ferritin-tsat-thresholds.png.asset.json";
import ironTransportHepcidin from "@/assets/iron-transport-hepcidin.jpeg.asset.json";
import ironIceCreamAnalogy from "@/assets/iron-ice-cream-analogy.jpeg.asset.json";
import ironDeficiencyStages from "@/assets/iron-deficiency-stages.png.asset.json";
import rlsIronAlgorithm1 from "@/assets/rls-iron-algorithm-1.png.asset.json";
import rlsIronAlgorithm2 from "@/assets/rls-iron-algorithm-2.png.asset.json";
import rlsIronTreatmentCombined from "@/assets/rls-iron-treatment-combined.png.asset.json";
import lipidTargetGuide from "@/assets/lipid-target-guide.png.asset.json";
import mallampatiScore from "@/assets/mallampati-score.png.asset.json";
import dkaDiagnosticCriteria from "@/assets/dka-diagnostic-criteria.jpeg.asset.json";
import dkaHhsManagementAlgorithm from "@/assets/dka-hhs-management-algorithm.jpg.asset.json";
import type5DiabetesUpdate from "@/assets/type-5-diabetes-mellitus-update.png.asset.json";
import {
  ADA_2027_HTN_DIABETES_GALLERY_DESCRIPTION,
  ADA_2027_HTN_DIABETES_GALLERY_LABEL,
  ADA_2027_HTN_DIABETES_ID,
  ADA_2027_HTN_DIABETES_OVERVIEW_PATH,
  ADA_2027_HTN_DIABETES_SRC,
  ADA_2027_HTN_DIABETES_TAB_PATH,
} from "@/pages/hypertension/ada2027HtnDiabetes";
import {
  SUBCLINICAL_HYPERTHYROIDISM_GALLERY_DESCRIPTION,
  SUBCLINICAL_HYPERTHYROIDISM_GALLERY_LABEL,
  SUBCLINICAL_HYPERTHYROIDISM_ID,
  SUBCLINICAL_HYPERTHYROIDISM_PATH,
  SUBCLINICAL_HYPERTHYROIDISM_SRC,
} from "@/calculators/thyroid/subclinicalHyperthyroidism";

// Images bundled from src/assets rather than hosted on the CDN. Note that
// diabetes-treatment-algorithm-v2.jpg.asset.json is NOT used here: its url points
// at /images/diabetes-treatment-algorithm-v2.jpg, which does not exist in public/.
import cprFrameworkImg from "@/assets/cpr-framework.png";
import cvRiskMeasuresImg from "@/assets/cv-risk-measures.png";
import diabetesTreatmentAlgorithmV2Img from "@/assets/diabetes-treatment-algorithm-v2.jpg";
import foodPoisoningAlgorithmImg from "@/assets/food-poisoning-algorithm.jpg";
import foodPoisoningPoster2Img from "@/assets/food-poisoning-poster-2.jpg";
import frailtyQuestionnaireImg from "@/assets/frailty-questionnaire.jpg";
import frailtyScaleChartImg from "@/assets/frailty-scale-chart.jpg";
import heroDoctorImg from "@/assets/hero-doctor.jpg";
import lipidPanelDecodedImg from "@/assets/lipid-panel-decoded.jpg";
import lipidsGeminiImg from "@/assets/Lipids Gemini_Generated_Image_4o82814o82814o82.png";
import lipoproteinParticlesImg from "@/assets/lipoprotein-particles.png";
import niceCkdAlgorithmImg from "@/assets/nice-ckd-algorithm.png";

export interface ImageEntry {
  id: string;
  src: string;
  label: string;
  category: string;
  description: string;
  sourcePages: { label: string; path: string }[];
  /**
   * Extra ids that older deep links use for this same image, so a page that
   * passes `acs-lipid-algorithm-lai` still resolves to `acs-lipid-algorithm`.
   */
  aliases?: string[];
}

export const IMAGE_CATALOG: ImageEntry[] = [
  // ─── Diabetes ───
  { id: "semaglutide-vs-tirzepatide", src: "/images/semaglutide-vs-tirzepatide.jpg", label: "Semaglutide vs Tirzepatide", category: "Diabetes", description: "Head-to-head comparison — metabolic vs cardiorenal outcomes", sourcePages: [{ label: "Diabetes Treatment", path: "/diabetes/treatment" }, { label: "GLP-1 Administration", path: "/db/glp1-administration" }] },
  { id: "dka-criteria", src: dkaDiagnosticCriteria.url, label: "DKA Diagnostic Criteria (ADA/EASD)", category: "Diabetes", description: "New DKA criteria — D: diabetes/hyperglycaemia (glucose ≥11.1 mmol/L or 200 mg/dL, or prior diabetes), K: ketosis (β-hydroxybutyrate ≥3.0 mmol/L or urine ketone strip 2+ or greater), A: metabolic acidosis (pH <7.3 and/or bicarbonate <18 mmol/L)", sourcePages: [{ label: "Hyperglycemic Emergency", path: "/hyperglycemic-emergency" }, { label: "Diabetes Treatment", path: "/diabetes/treatment" }] },
  { id: "dka-algorithm", src: dkaHhsManagementAlgorithm.url, label: "DKA & HHS Management Algorithm", category: "Diabetes", description: "ADA/EASD management protocol for DKA and HHS — IV fluids, insulin and potassium run in parallel, with resolution definitions, glucose unit conversions, and bicarbonate/phosphate cautions", sourcePages: [{ label: "Hyperglycemic Emergency", path: "/hyperglycemic-emergency" }, { label: "Diabetes Treatment", path: "/diabetes/treatment" }] },
  { id: "hhs-algorithm", src: "/hhs-algorithm.jpg", label: "HHS Algorithm", category: "Diabetes", description: "Hyperosmolar Hyperglycemic State management algorithm", sourcePages: [{ label: "Hyperglycemic Emergency", path: "/hyperglycemic-emergency" }, { label: "Diabetes Treatment", path: "/diabetes/treatment" }] },
  { id: "mixed-dka-hhs", src: "/mixed-dka-hhs-algorithm.jpg", label: "Mixed DKA/HHS Algorithm", category: "Diabetes", description: "Mixed DKA and HHS management algorithm", sourcePages: [{ label: "Hyperglycemic Emergency", path: "/hyperglycemic-emergency" }, { label: "Diabetes Treatment", path: "/diabetes/treatment" }], aliases: ["mixed-dka-hhs-algorithm"] },
  ...DKA_CLINICAL_REFERENCE_CHARTS.map((chart) => ({
    id: chart.id,
    src: chart.src,
    label: chart.galleryLabel,
    category: "Diabetes",
    description: chart.galleryDescription,
    sourcePages: [
      { label: "Hyperglycemic Emergency", path: `${DKA_CLINICAL_REFERENCE_CHARTS_PATH}#${chart.id}` },
      { label: "Diabetes Treatment", path: `${DKA_CLINICAL_REFERENCE_CHARTS_TREATMENT_PATH}#${chart.id}` },
    ],
  })),
  { id: "insulins", src: "/images/Insulins.jpg", label: "Insulin Types", category: "Diabetes", description: "Types of insulin preparations", sourcePages: [{ label: "Insulin Guide", path: "/diabetes/insulin-guide" }] },
  { id: "insulin-types-graph", src: "/images/insulin-types-graph.png", label: "Insulin Types Graph", category: "Diabetes", description: "Insulin action profiles graph", sourcePages: [{ label: "Insulin Guide", path: "/diabetes/insulin-guide" }] },
  { id: "geriatric-syndromes", src: "/geriatric-syndromes.jpg", label: "Geriatric Syndromes", category: "Diabetes", description: "Geriatric syndromes in diabetes management", sourcePages: [{ label: "Diabetes Treatment", path: "/diabetes/treatment" }] },
  { id: "dm-types-reference", src: "/dm-types-reference.jpg", label: "Diabetes Mellitus Types Classification", category: "Diabetes", description: "Classification reference table for the types of diabetes mellitus", sourcePages: [{ label: "Diabetes Overview", path: "/diabetes/overview" }] },
  { id: "type-5-diabetes-update", src: type5DiabetesUpdate.url, label: "Type 5 Diabetes Mellitus — Recent Update", category: "Diabetes", description: "User-supplied ADA 2027 update on Type 5 diabetes mellitus (malnutrition-related diabetes): terminology, definition, key features and exam pearl", sourcePages: [{ label: "Diabetes Overview", path: "/diabetes/overview#type-5-diabetes-update" }] },
  { id: "obesity-glp1-checklist", src: "/obesity-glp1-checklist.jpg", label: "Obesity GLP-1 Treatment Checklist", category: "Diabetes", description: "Checklist for obesity management with GLP-1 receptor agonists", sourcePages: [{ label: "GLP-1 Administration", path: "/db/glp1-administration" }, { label: "GLP-1 Doses", path: "/obesity/glp1-dosing" }] },
  { id: "diabetes-treatment-algorithm", src: diabetesTreatmentAlgorithm.url, label: "Diabetes Treatment Algorithm", category: "Diabetes", description: "Treatment algorithm for type 2 diabetes mellitus", sourcePages: [{ label: "Diabetes Treatment", path: "/diabetes/treatment" }] },
  { id: "diabetes-treatment-algorithm-v2", src: diabetesTreatmentAlgorithmV2Img, label: "Diabetes Treatment Algorithm (with Insulin Icodec)", category: "Diabetes", description: "Algorithm for the treatment of type 2 diabetes including insulin icodec — when to start insulin, basal titration, and where once-weekly icodec fits", sourcePages: [{ label: "Diabetes Treatment", path: "/diabetes/treatment" }, { label: "T2D Treatment Algorithm", path: "/type2-treatment-algorithm" }] },

  // ─── Hypertension ───
  { id: "htn-algorithm-steps", src: "/images/htn-algorithm-steps.jpg", label: "HTN Algorithm Steps", category: "Hypertension", description: "Hypertension treatment algorithm steps", sourcePages: [{ label: "HTN Algorithm Flowchart", path: "/hypertension/assessment" }] },
  { id: "htn-comorbidity-matrix", src: "/images/htn-comorbidity-matrix.jpg", label: "HTN Comorbidity Matrix", category: "Hypertension", description: "Hypertension comorbidity treatment matrix", sourcePages: [{ label: "HTN Algorithm Flowchart", path: "/hypertension/assessment" }] },
  { id: "htn-rx", src: "/images/htn-rx.png", label: "HTN Medication Guide", category: "Hypertension", description: "Hypertension medication reference", sourcePages: [{ label: "HTN Medication Guide", path: "/hypertension/medication-guide" }] },
  { id: "beta-blocker-selection", src: "/beta-blocker-selection.jpg", label: "Beta-Blocker Selection Guide", category: "Hypertension", description: "Choose the right beta-blocker based on clinical phenotype", sourcePages: [{ label: "HTN Medication Guide", path: "/hypertension/medication-guide" }] },
  { id: "haaland-mnemonic", src: haalandMnemonic.url, label: "HAALAND Mnemonic — Secondary HTN", category: "Hypertension", description: "HAALAND mnemonic for secondary hypertension causes (Hyperaldosteronism, Aortic coarctation, Apnea/OSA, Liddle syndrome, Adrenal, Nephropathy, Drugs)", sourcePages: [{ label: "Secondary HTN Evaluation", path: "/hypertension/assessment" }] },
  { id: PRIMARY_ALDOSTERONISM_REFERENCE_ID, src: PRIMARY_ALDOSTERONISM_REFERENCE_SRC, label: "Primary Aldosteronism — Screening, ARR, Treatment and Monitoring", category: "Hypertension", description: "Primary aldosteronism reference chart — screening investigations, ARR interpretation, medication effects and washout, subtype treatment, and MRA monitoring", sourcePages: [{ label: "Secondary HTN", path: "/hypertension/secondary-htn#primary-aldosteronism-reference" }] },
  { id: "mra-pocket-card", src: "/__l5e/assets-v1/0da12e7b-777a-4554-ba13-192499cd8e22/mra-pocket-card.jpg", label: "MRA Pocket Card", category: "Hypertension", description: "Spironolactone vs Eplerenone vs Finerenone — steroidal & nonsteroidal MRAs: uses, dosing, key cautions", sourcePages: [{ label: "HTN Medication Guide", path: "/hypertension/medication-guide" }] },
  { id: "tamp-dcmi", src: tampDcmi.url, label: "TAMP-DCMI Resistant HTN Guide", category: "Hypertension", description: "TAMP-DCMI framework for resistant hypertension — treatment sequencing and drug-class selection", sourcePages: [{ label: "HTN Treatment", path: "/hypertension/treatment" }] },
  { id: ADA_2027_HTN_DIABETES_ID, src: ADA_2027_HTN_DIABETES_SRC, label: ADA_2027_HTN_DIABETES_GALLERY_LABEL, category: "Hypertension", description: ADA_2027_HTN_DIABETES_GALLERY_DESCRIPTION, sourcePages: [{ label: "Hypertension Overview", path: ADA_2027_HTN_DIABETES_OVERVIEW_PATH }, { label: "Hypertension", path: ADA_2027_HTN_DIABETES_TAB_PATH }] },

  // ─── Lipids ───
  { id: "lipids-infographic", src: "/lipids-infographic.jpg", label: "Lipids Infographic", category: "Lipids", description: "Lipid management overview infographic", sourcePages: [{ label: "Lipids Overview", path: "/lipids/overview" }] },
  { id: "ascvd-risk-stratification", src: "/images/ascvd-risk-stratification-lai.jpg", label: "ASCVD Risk Stratification", category: "Lipids", description: "ASCVD risk stratification by LAI guidelines", sourcePages: [{ label: "Lipids Assessment", path: "/lipids/assessment" }], aliases: ["ascvd-risk-stratification-lai"] },
  { id: "subclinical-atherosclerosis", src: subclinicalAtherosclerosis.url, label: "Subclinical Atherosclerosis", category: "Lipids", description: "Subclinical atherosclerosis vs clinical ASCVD — definition, decision algorithm, coronary/carotid/peripheral/aortic plaque criteria, plaque burden and multiterritorial disease", sourcePages: [{ label: "Lipids Assessment", path: "/lipids/assessment" }] },

  { id: "hypertriglyceridemia-algorithm", src: "/images/hypertriglyceridemia-algorithm-lai.jpg", label: "Hypertriglyceridemia Algorithm", category: "Lipids", description: "Hypertriglyceridemia management algorithm (LAI)", sourcePages: [{ label: "Lipids Assessment", path: "/lipids/assessment" }], aliases: ["hypertriglyceridemia-algorithm-lai"] },
  { id: "hypertriglyceridemia-cac", src: "/images/hypertriglyceridemia-cac-lai.jpg", label: "Hypertriglyceridemia CAC", category: "Lipids", description: "Hypertriglyceridemia CAC-based approach (LAI)", sourcePages: [{ label: "Lipids Assessment", path: "/lipids/assessment" }], aliases: ["hypertriglyceridemia-cac-lai"] },
  { id: "cacs-risk-stratification", src: "/images/cacs-risk-stratification-lai.jpg", label: "CACS Risk Stratification", category: "Lipids", description: "Coronary artery calcium score risk stratification (LAI)", sourcePages: [{ label: "Lipids Assessment", path: "/lipids/assessment" }], aliases: ["cacs-risk-stratification-lai"] },
  { id: "cacs-risk-targets", src: "/images/cacs-risk-targets-lai.jpg", label: "CACS Risk Targets", category: "Lipids", description: "CACS-based lipid treatment targets (LAI)", sourcePages: [{ label: "Lipids Assessment", path: "/lipids/assessment" }], aliases: ["cacs-risk-targets-lai"] },
  { id: "diabetes-lipid-algorithm", src: "/images/diabetes-lipid-algorithm-lai.jpg", label: "Diabetes Lipid Algorithm", category: "Lipids", description: "Lipid management in diabetes (LAI)", sourcePages: [{ label: "Lipids Assessment", path: "/lipids/assessment" }], aliases: ["diabetes-lipid-algorithm-lai"] },
  { id: "acs-lipid-algorithm", src: "/images/acs-lipid-algorithm-lai.jpg", label: "ACS Lipid Algorithm", category: "Lipids", description: "Post-ACS lipid management algorithm (LAI)", sourcePages: [{ label: "Lipids Assessment", path: "/lipids/assessment" }], aliases: ["acs-lipid-algorithm-lai"] },
  { id: "lai-treatment-algorithm", src: "/images/lai-treatment-algorithm.jpg", label: "LAI Treatment Algorithm", category: "Lipids", description: "Lipid Association of India treatment algorithm", sourcePages: [{ label: "Lipids Assessment", path: "/lipids/assessment" }] },
  { id: "lipid-goals-by-risk", src: "/images/lipid-goals-by-risk-lai.jpg", label: "Lipid Goals by Risk", category: "Lipids", description: "Lipid treatment goals by risk category (LAI)", sourcePages: [{ label: "Lipids Assessment", path: "/lipids/assessment" }], aliases: ["lipid-goals-by-risk-lai"] },
  { id: "cv-risk-measures", src: cvRiskMeasuresImg, label: "CV Risk Measures", category: "Lipids", description: "Cardiovascular risk measures used to stratify and monitor lipid therapy", sourcePages: [{ label: "Lipid Panel", path: "/lipid-panel" }] },
  { id: "lipid-panel-decoded", src: lipidPanelDecodedImg, label: "Lipid Panel Decoded", category: "Lipids", description: "How to read a lipid panel — what each reported value means", sourcePages: [{ label: "Lipid Panel", path: "/lipid-panel" }] },
  { id: "lipoprotein-particles", src: lipoproteinParticlesImg, label: "Lipoprotein Particles", category: "Lipids", description: "Lipoprotein particle classes and their atherogenic contribution", sourcePages: [{ label: "Lipid Panel", path: "/lipid-panel" }] },
  { id: "lipids-gemini-infographic", src: lipidsGeminiImg, label: "Lipid Particles Infographic", category: "Lipids", description: "Illustrated overview of lipid particles and lipid transport", sourcePages: [{ label: "Lipid Panel", path: "/lipid-panel" }] },
  { id: "cpr-framework", src: cprFrameworkImg, label: "CPR Framework", category: "Lipids", description: "CPR framework applied to cardiovascular risk and lipid management", sourcePages: [{ label: "Lipid Panel", path: "/lipid-panel" }] },
  { id: "lipid-target-guide", src: lipidTargetGuide.url, label: "Lipid Targets Guide", category: "Lipids", description: "LDL-C and ApoB goals by risk category", sourcePages: [{ label: "Lipids", path: "/lipids" }] },

  // ─── Anemia / Coagulation ───
  { id: "bleed-algorithm", src: "/images/bleed-algorithm.png", label: "Bleeding Algorithm", category: "Anemia & Coagulation", description: "Bleeding disorder evaluation algorithm", sourcePages: [{ label: "Bleeding/Clotting Evaluator", path: "/anemia" }] },
  { id: "thrombosis-algorithm", src: "/images/thrombosis-algorithm.png", label: "Thrombosis Algorithm", category: "Anemia & Coagulation", description: "Thrombosis evaluation algorithm", sourcePages: [{ label: "Bleeding/Clotting Evaluator", path: "/anemia" }] },
  { id: "dic-isth-score", src: "/images/dic-isth-score.webp", label: "DIC ISTH Score", category: "Anemia & Coagulation", description: "ISTH DIC scoring system", sourcePages: [{ label: "Bleeding/Clotting Evaluator", path: "/anemia" }] },
  { id: "anticoagulation-reference", src: "/images/anticoagulation-reference.jpg", label: "Anticoagulation Reference", category: "Anemia & Coagulation", description: "Anticoagulation reference chart", sourcePages: [{ label: "Bleeding/Clotting Evaluator", path: "/anemia" }, { label: "Anticoagulants", path: "/anemia" }] },
  { id: "iron-profile-story", src: ironProfileStory.url, label: "Iron Profile Patterns", category: "Anemia & Coagulation", description: "IDA vs anaemia of chronic disease vs sideroblastic anaemia: serum iron, TSAT, ferritin and TIBC patterns", sourcePages: [{ label: "Iron Interpretation", path: "/anemia" }] },
  { id: "thrombocytopenia-algorithm", src: "/thrombocytopenia-algorithm.jpg", label: "Thrombocytopenia Diagnostic Algorithm", category: "Anemia & Coagulation", description: "Diagnostic algorithm for thrombocytopenia — pseudo-thrombocytopenia, consumption, marrow failure and sequestration", sourcePages: [{ label: "Thrombocytopenia Evaluator", path: "/anemia" }] },
  { id: "anemia-classification-mnemonic", src: "/images/anemia-classification-mnemonic.jpg", label: "Anemia Classification Mnemonics", category: "Anemia & Coagulation", description: "Mnemonics for anaemia classification — TAILS / BIG FAT RBC / CHART / HALT", sourcePages: [{ label: "Anemia", path: "/anemia" }] },
  { id: "ferritin-tsat-thresholds", src: ferritinTsatThresholds.url, label: "Ferritin & TSAT Thresholds", category: "Anemia & Coagulation", description: "Suggested ferritin and TSAT thresholds by clinical context", sourcePages: [{ label: "Iron Therapy", path: "/anemia" }] },
  { id: "iron-transport-hepcidin", src: ironTransportHepcidin.url, label: "Iron Transport & Hepcidin", category: "Anemia & Coagulation", description: "Iron storage (ferritin), free iron pool, transferrin transport and hepcidin regulation", sourcePages: [{ label: "Iron Therapy", path: "/anemia" }] },
  { id: "iron-ice-cream-analogy", src: ironIceCreamAnalogy.url, label: "Iron Studies — Ice Cream Shop Analogy", category: "Anemia & Coagulation", description: "Ice cream shop analogy for ferritin storage, free iron pool, transferrin, serum iron, TIBC and TSAT", sourcePages: [{ label: "Iron Therapy", path: "/anemia" }] },
  { id: "iron-deficiency-stages", src: ironDeficiencyStages.url, label: "Iron Deficiency Stages", category: "Anemia & Coagulation", description: "MCV, RDW, sTfR, ferritin, TIBC, ZPP and transferrin saturation across normal, iron depletion, iron-deficient erythropoiesis and iron deficiency anaemia", sourcePages: [{ label: "Iron Therapy", path: "/anemia" }] },
  { id: "rls-iron-algorithm-1", src: rlsIronAlgorithm1.url, label: "RLS Iron Therapy Algorithm", category: "Anemia & Coagulation", description: "Restless legs syndrome — diagnosis, iron assessment, TSAT and ferritin thresholds, and the oral iron pathway", sourcePages: [{ label: "Iron Therapy", path: "/anemia" }] },
  { id: "rls-iron-algorithm-2", src: rlsIronAlgorithm2.url, label: "RLS IV Iron Algorithm", category: "Anemia & Coagulation", description: "Indications for IV iron in restless legs syndrome — FCM and LMW iron dextran dosing, follow-up and repeat infusion criteria", sourcePages: [{ label: "Iron Therapy", path: "/anemia" }] },
  { id: "rls-iron-treatment-combined", src: rlsIronTreatmentCombined.url, label: "RLS Iron Treatment — Combined Algorithm", category: "Anemia & Coagulation", description: "Side-by-side adult RLS and child RLS/PLMD iron treatment algorithm — TSAT and ferritin thresholds, oral versus IV iron, FCM and LMW iron dextran dosing, follow-up and repeat infusion criteria", sourcePages: [{ label: "Iron Therapy", path: "/anemia" }] },
  { id: FCM_HYPOPHOSPHATEMIA_REFERENCE_ID, src: FCM_HYPOPHOSPHATEMIA_REFERENCE_SRC, label: FCM_HYPOPHOSPHATEMIA_REFERENCE_GALLERY_LABEL, category: "Anemia & Coagulation", description: FCM_HYPOPHOSPHATEMIA_REFERENCE_GALLERY_DESCRIPTION, sourcePages: [{ label: "Iron Therapy", path: FCM_HYPOPHOSPHATEMIA_REFERENCE_PATH }, { label: "Iron Calculator", path: FCM_HYPOPHOSPHATEMIA_REFERENCE_IRON_PATH }, { label: "FCM Hypophosphatemia", path: FCM_HYPOPHOSPHATEMIA_REFERENCE_PAGE_PATH }] },

  // ─── Thyroid ───
  { id: "hyperthyroidism-algorithm", src: "/images/hyperthyroidism-algorithm.jpg", label: "Hyperthyroidism Algorithm", category: "Thyroid", description: "Hyperthyroidism management algorithm", sourcePages: [{ label: "Thyroid Calculator", path: "/thyroid" }] },
  { id: SUBCLINICAL_HYPERTHYROIDISM_ID, src: SUBCLINICAL_HYPERTHYROIDISM_SRC, label: SUBCLINICAL_HYPERTHYROIDISM_GALLERY_LABEL, category: "Thyroid", description: SUBCLINICAL_HYPERTHYROIDISM_GALLERY_DESCRIPTION, sourcePages: [{ label: "Thyroid Calculator", path: SUBCLINICAL_HYPERTHYROIDISM_PATH }] },

  // ─── Women's Health ───
  { id: "pmos-dx-eval", src: "/images/pmos-dx-eval.png", label: "PMOS Diagnosis & Evaluation", category: "Women's Health", description: "PCOS/PMOS diagnosis and evaluation algorithm", sourcePages: [{ label: "PCOS", path: "/pcos" }, { label: "Women Health", path: "/women-health" }, { label: "Lipid Panel", path: "/lipid-panel" }] },
  { id: "hrt-algorithm", src: "/images/hrt-algorithm.png", label: "HRT Algorithm", category: "Women's Health", description: "Hormone replacement therapy algorithm", sourcePages: [{ label: "Women Health", path: "/women-health" }] },

  // ─── Other ───
  { id: "vitamin-d", src: vitaminDProtocol.url, label: "Vitamin D Treatment & Monitoring Protocol", category: "Other", description: "Comprehensive protocol for vitamin D assessment and management. Includes loading doses (e.g., 60k IU weekly) and maintenance strategies. Source: Clinical Consensus Guidelines.", sourcePages: [{ label: "Vitamin D", path: "/vitamin-d" }] },
  { id: "constipation-definition", src: constipationDefinition.url, label: "Constipation Definition & Causes", category: "Other", description: "Definition of constipation and common acute and chronic causes", sourcePages: [{ label: "Constipation", path: "/acute-diarrhoea" }] },
  { id: "constipation-management", src: constipationManagement.url, label: "Constipation Management", category: "Other", description: "Stepwise pharmacological and lifestyle management of constipation", sourcePages: [{ label: "Constipation", path: "/acute-diarrhoea" }] },
  { id: "masld-overview", src: masldOverview.url, label: "MASLD Overview", category: "Other", description: "MASLD assessment, management and treatment overview infographic", sourcePages: [{ label: "Liver Mini App", path: "/liver" }] },
  { id: "fatigue-flowchart", src: "/fatigue-flowchart.jpg", label: "Fatigue Flowchart", category: "Other", description: "Fatigue evaluation flowchart", sourcePages: [{ label: "Fatigue", path: "/fatigue" }] },
  { id: "anticoagulation-cheatsheet", src: "/anticoagulation-cheatsheet.jpg", label: "Anticoagulation Cheatsheet", category: "Other", description: "Anticoagulation quick reference", sourcePages: [{ label: "Liver Mini App", path: "/liver" }] },
  { id: "doctor-monitors", src: "/doctor-monitors.jpg", label: "Doctor Monitors", category: "Other", description: "Landing page hero image", sourcePages: [{ label: "Landing Page", path: "/" }] },
  { id: "vitamin-d-chart", src: "/images/vitamin-d.png", label: "Vitamin D Reference Chart", category: "Other", description: "Vitamin D reference chart — sources, thresholds and interpretation", sourcePages: [{ label: "Vitamin D", path: "/vitamin-d" }] },
  { id: "standard-drink-guide", src: "/standard-drink-guide.svg", label: "Standard Drink Sizes", category: "Other", description: "Standard drink sizes reference guide — beer, wine, and spirits", sourcePages: [{ label: "Liver Mini App", path: "/liver" }] },
  { id: "frailty-cfs-scale", src: "/frailty-cfs-scale.png", label: "Clinical Frailty Scale", category: "Other", description: "Clinical Frailty Scale — grading frailty from very fit through to terminally ill", sourcePages: [{ label: "Frailty Calculator", path: "/frailty-calculator" }, { label: "Geriatrics", path: "/geriatrics" }] },
  { id: "frailty-scale-chart", src: frailtyScaleChartImg, label: "Frailty Scale Chart", category: "Other", description: "Frailty scale reference chart", sourcePages: [{ label: "Frailty Calculator", path: "/frailty-calculator" }] },
  { id: "frailty-questionnaire", src: frailtyQuestionnaireImg, label: "Frailty Questionnaire & CFS Scoring", category: "Other", description: "Frailty questionnaire and CFS scoring flowchart for assigning frailty categories from reported functional dependence and symptoms", sourcePages: [{ label: "Frailty Calculator", path: "/frailty-calculator" }, { label: "Geriatrics", path: "/geriatrics" }] },
  { id: "hero-doctor", src: heroDoctorImg, label: "Cardiovascular Care", category: "Other", description: "Cardiovascular care illustration used in the lipid panel", sourcePages: [{ label: "Lipid Panel", path: "/lipid-panel" }] },
  { id: "mallampati-score", src: mallampatiScore.url, label: "Mallampati Score", category: "Other", description: "Mallampati classification (Class I–IV) airway diagram for predicting difficult intubation", sourcePages: [{ label: "Perioperative Tools", path: "/perioperative-calculators" }] },

  // ─── Infections ───
  { id: "antibiotic-spectrum-map", src: "/images/antibiotic-spectrum-map.jpg", label: "Antibiotic Spectrum Map", category: "Infections", description: "Quick visual guide to antibiotic coverage — Gram-positive, Gram-negative, anaerobes, and atypicals", sourcePages: [{ label: "Infections", path: "/infections" }] },
  { id: "acute-diarrhoea-classification", src: acuteDiarrhoeaClassification.url, label: "Acute Diarrhoea Classification", category: "Infections", description: "Acute diarrhoea classification and initial management approach", sourcePages: [{ label: "Diarrhoea and Constipation", path: "/acute-diarrhoea" }] },
  // Note: the food-poisoning poster and the "acute diarrhoea overview poster" are the
  // same artwork in this repo (byte-identical files), so they share one entry.
  { id: "food-poisoning-poster", src: "/images/acute-diarrhoea.jpg", label: "Acute Diarrhoea / Food Poisoning Poster", category: "Infections", description: "Risk stratification and management overview poster — classification by incubation period and clinical syndrome", sourcePages: [{ label: "Food Poisoning", path: "/food-poisoning" }, { label: "Acute Diarrhoea", path: "/acute-diarrhoea" }] },
  { id: "food-poisoning-poster-2", src: foodPoisoningPoster2Img, label: "Food Poisoning Reference Poster", category: "Infections", description: "Additional food poisoning reference poster", sourcePages: [{ label: "Food Poisoning", path: "/food-poisoning" }] },
  { id: "food-poisoning-algorithm", src: foodPoisoningAlgorithmImg, label: "Food Poisoning Algorithm", category: "Infections", description: "Approach to suspected food poisoning — assessment and management algorithm", sourcePages: [{ label: "Food Poisoning", path: "/food-poisoning" }] },
  { id: "vaccines-live-vs-inactivated", src: vaccinesLiveVsInactivated.url, label: "Live vs Inactivated Vaccines", category: "Infections", description: "Live attenuated versus inactivated vaccines — and when each is contraindicated", sourcePages: [{ label: "Adult Vaccinations", path: "/adult-vaccinations" }] },
  { id: VACCINES_BEFORE_BIOLOGIC_ID, src: VACCINES_BEFORE_BIOLOGIC_SRC, label: VACCINES_BEFORE_BIOLOGIC_GALLERY_LABEL, category: "Infections", description: VACCINES_BEFORE_BIOLOGIC_GALLERY_DESCRIPTION, sourcePages: [{ label: "Adult Vaccinations", path: `${VACCINES_BEFORE_BIOLOGIC_PATH}#${VACCINES_BEFORE_BIOLOGIC_ID}` }] },

  // ─── Renal / AKI ───
  { id: "kdigo-2026-aki-akd-guideline", src: kdigoAkiAkd.url, label: "KDIGO 2026 AKI & AKD Guideline", category: "Renal / AKI", description: "Definitions and diagnostic criteria for acute kidney injury and acute kidney disease", sourcePages: [{ label: "AKI / AKD Mini App", path: "/aki-akd" }] },
  { id: "fst-infographic", src: "/images/fst-infographic.png", label: "FST Infographic", category: "Renal / AKI", description: "Furosemide Stress Test — predicting AKI progression", sourcePages: [{ label: "AKI Criteria", path: "/aki-criteria" }] },
  { id: "kdigo-staging-reference", src: "/kdigo-staging-reference.jpg", label: "KDIGO Staging Reference", category: "Renal / AKI", description: "KDIGO staging reference for acute kidney injury and chronic kidney disease", sourcePages: [{ label: "CKD Guideline", path: "/db/ckd-guideline" }, { label: "AKI / AKD", path: "/aki-criteria" }] },
  { id: "nice-ckd-algorithm", src: niceCkdAlgorithmImg, label: "NICE CKD Algorithm", category: "Renal / AKI", description: "NICE algorithm for the investigation and management of chronic kidney disease", sourcePages: [{ label: "CKD Guideline", path: "/db/ckd-guideline" }] },

  // ─── Infections ───
  { id: "antibiotics-spectrum", src: antibioticsSpectrum.url, label: "Antibiotics by Spectrum", category: "Infections", description: "Complete classification of antibiotics by gram-positive, gram-negative, and broad/mixed spectrum coverage", sourcePages: [{ label: "Infections", path: "/infections" }] },

  // ─── Anemia / Hemolysis ───
  { id: "hemolytic-anemia-algorithm", src: "/images/hemolytic-anemia-algorithm.jpg", label: "Hemolytic Anemia Algorithm", category: "Anemia & Coagulation", description: "Diagnostic algorithm for hemolytic anemia — Coombs-negative workup", sourcePages: [{ label: "Anemia", path: "/anemia" }] },
  { id: "anemia-algorithm", src: "/images/anemia-algorithm.jpg", label: "Anemia Algorithm", category: "Anemia & Coagulation", description: "MCV-based diagnostic algorithm for anemia — microcytic, normocytic, and macrocytic classification", sourcePages: [{ label: "Anemia", path: "/anemia" }] },
  { id: "essential-thrombocythemia-algorithm", src: "/images/essential-thrombocythemia-algorithm.jpg", label: "Essential Thrombocythemia Algorithm", category: "Anemia & Coagulation", description: "IPSET-thrombosis risk stratification and treatment algorithm for essential thrombocythemia", sourcePages: [{ label: "Anemia", path: "/anemia" }] },
  { id: "polycythemia-vera-algorithm", src: "/images/polycythemia-vera-algorithm.jpg", label: "Polycythemia Vera Algorithm", category: "Anemia & Coagulation", description: "Risk-stratified treatment algorithm for polycythemia vera — phlebotomy, aspirin, and cytoreductive therapy", sourcePages: [{ label: "Anemia", path: "/anemia" }] },
  { id: "erythrocytosis-approach", src: "/images/erythrocytosis/approach-to-erythrocytosis.jpg", label: "Approach to Erythrocytosis", category: "Anemia & Coagulation", description: "Diagnostic algorithm for erythrocytosis — PV vs secondary, JAK2 testing, and WHO criteria", sourcePages: [{ label: "Erythrocytosis / PV", path: "/anemia?tab=erythrocytosis" }] },
  { id: "erythrocytosis-molecular-key", src: "/images/erythrocytosis/molecular-key.jpg", label: "The Molecular Key — JAK2 in PV", category: "Anemia & Coagulation", description: "JAK2 V617F and exon 12 mutations driving polycythemia vera, with molecular testing approach", sourcePages: [{ label: "Erythrocytosis / PV", path: "/anemia?tab=erythrocytosis" }] },
  { id: "erythrocytosis-jak2-exon12", src: "/images/erythrocytosis/jak2-exon12.jpg", label: "Why JAK2 Exon 12 Matters", category: "Anemia & Coagulation", description: "JAK2 exon 12 mutations in V617F-negative PV — constitutive JAK-STAT activation and bone marrow findings", sourcePages: [{ label: "Erythrocytosis / PV", path: "/anemia?tab=erythrocytosis" }] },
  { id: "erythrocytosis-mpn-mutations", src: "/images/erythrocytosis/mpn-mutations.jpg", label: "MPN Driver Mutations", category: "Anemia & Coagulation", description: "Characteristic driver mutations of PV, ET, PMF, CML, and systemic mastocytosis", sourcePages: [{ label: "Erythrocytosis / PV", path: "/anemia?tab=erythrocytosis" }] },
  { id: "erythrocytosis-pv-vs-secondary", src: "/images/erythrocytosis/pv-vs-secondary.jpg", label: "PV vs Secondary Erythrocytosis", category: "Anemia & Coagulation", description: "Comparison of polycythemia vera and secondary erythrocytosis — causes and clinical clues", sourcePages: [{ label: "Erythrocytosis / PV", path: "/anemia?tab=erythrocytosis" }] },
  { id: "erythrocytosis-management", src: "/images/erythrocytosis/management-key-points.jpg", label: "Management & Key Points in PV", category: "Anemia & Coagulation", description: "WHO 2022 criteria, clinical features, complications, treatment principles, and risk stratification in PV", sourcePages: [{ label: "Erythrocytosis / PV", path: "/anemia?tab=erythrocytosis" }] },
  { id: "et-ipset-algorithm", src: "/images/erythrocytosis/et-ipset-algorithm.jpg", label: "Essential Thrombocythemia — IPSET-thrombosis", category: "Anemia & Coagulation", description: "Risk stratification and treatment algorithm for essential thrombocythemia (IPSET-thrombosis)", sourcePages: [{ label: "Erythrocytosis / PV", path: "/anemia?tab=erythrocytosis" }] },
  { id: "pv-treatment-algorithm", src: "/images/erythrocytosis/pv-treatment-algorithm.jpg", label: "Polycythemia Vera — Treatment Algorithm", category: "Anemia & Coagulation", description: "Risk-stratified treatment algorithm for polycythemia vera — phlebotomy, aspirin, cytoreductive therapy, ruxolitinib", sourcePages: [{ label: "Erythrocytosis / PV", path: "/anemia?tab=erythrocytosis" }] },
  { 
    id: "structured-hypercortisolism-screen", 
    src: structuredHypercortisolism.url, 
    label: "Structured Hypercortisolism Screen for Refractory Big 4", 
    category: "Endocrinology & Osteoporosis", 
    description: "Structured approach to hypercortisolism screening in refractory T2D, HTN, obesity, and osteoporosis (Big 4). Includes case identification, pre-screen checks (therapeutic steroids, etc.), 1-mg overnight DST interpretation, and confirmatory evaluation path.", 
    sourcePages: [
      { label: "Diabetes", path: "/diabetes/treatment" },
      { label: "Secondary HTN", path: "/hypertension/assessment" },
      { label: "Obesity", path: "/obesity" }
    ] 
  },
  {
    id: "osteoporosis-treatment-approach",
    src: osteoporosisTreatment.url,
    label: "Osteoporosis Treatment Approach (2026)",
    category: "Endocrinology & Osteoporosis",
    description: "2026 update on osteoporosis medication sequencing: Anabolic-first strategy in very high-risk patients vs antiresorptive-first in high-risk patients. Source: Consensus clinical update 2026.",
    sourcePages: [
      { label: "Vitamin D", path: "/vitamin-d" },
      { label: "Geriatrics", path: "/geriatrics?tab=fractures" }
    ]
  },
  {
    id: "bisphosphonates-criteria",
    src: bisphosphonatesCriteria.url,
    label: "Clinical Criteria for Initiating Bisphosphonates",
    category: "Endocrinology & Osteoporosis",
    description: "Specific diagnostic thresholds for bisphosphonate therapy across primary osteoporosis, glucocorticoid-induced osteoporosis, and oncology-specific criteria. Includes mandatory clinical prerequisites (renal function, metabolic status, esophageal health).",
    sourcePages: [
      { label: "Vitamin D", path: "/vitamin-d" }
    ]
  },
  {
    id: "fragility-fracture-first-line-v2",
    src: fragilityFractureFirstLineV2.url,
    label: "Osteoporosis Fragility Fracture: First-Line Visual Guide",
    category: "Endocrinology & Osteoporosis",
    description: "Visual clinical guide for first-line osteoporosis treatment (Bisphosphonates). Includes clinical situation matching (ambulant vs dysphagia vs poor adherence), treatment selection (Alendronate, Risedronate, Zoledronic acid, Denosumab), and route/risk categorization.",
    sourcePages: [
      { label: "Vitamin D", path: "/vitamin-d" }
    ]
  },
  {
    id: "osteoporosis-summary",
    src: "/osteoporosis-summary.jpg",
    label: "Osteoporosis Summary",
    category: "Endocrinology & Osteoporosis",
    description: "Osteoporosis summary — diagnosis, treatment and follow-up",
    sourcePages: [
      { label: "Bone Health", path: "/bone-health" }
    ]
  },
  {
    id: "osteoporosis-algorithm",
    src: "/osteoporosis-algorithm.jpg",
    label: "Osteoporosis Treatment Algorithm",
    category: "Endocrinology & Osteoporosis",
    description: "Osteoporosis treatment algorithm — risk stratification and therapy selection",
    sourcePages: [
      { label: "Bone Health", path: "/bone-health" },
      { label: "Vitamin D", path: "/vitamin-d" }
    ]
  },
  {
    id: "fragility-fracture-management-guide",
    src: additionalOsteoporosisAlgorithm.url,
    label: "Fragility Fracture Management Guide",
    category: "Endocrinology & Osteoporosis",
    description: "Management guide for fragility fractures in osteoporosis",
    sourcePages: [
      { label: "Vitamin D", path: "/vitamin-d" },
      { label: "Bone Health", path: "/bone-health" }
    ]
  },
  {
    id: "osteoporosis-algorithm-flowchart-v3",
    src: "/images/osteoporosis-algorithm-flowchart-v3.png",
    label: "Bone health and osteoporosis algorithm flowchart (v3)",
    category: "Endocrinology & Osteoporosis",
    description: "Version 3 educational flowchart: prevention, screening, BMD versus fracture risk, initial high/very-high/low classification, special-scenario review, treatment pathways and follow-up. Companion to the interactive JSON-driven osteoporosis tool.",
    sourcePages: [
      { label: "Bone health / Osteoporosis", path: "/osteoporosis" },
      { label: "Vitamin D", path: "/vitamin-d" },
      { label: "Geriatrics", path: "/geriatrics?tab=fractures" }
    ]
  },

  // ─── Bladder & Urology ───
  { id: BLADDER_PHARMACOLOGY_REFERENCE_ID, src: BLADDER_PHARMACOLOGY_REFERENCE_SRC, label: BLADDER_PHARMACOLOGY_REFERENCE_GALLERY_LABEL, category: "Bladder & Urology", description: BLADDER_PHARMACOLOGY_REFERENCE_GALLERY_DESCRIPTION, sourcePages: [{ label: "Bladder & Urology", path: `${BLADDER_PHARMACOLOGY_REFERENCE_PATH}#${BLADDER_PHARMACOLOGY_REFERENCE_ID}` }] },

  {
    id: EOSINOPHILIA_ALGORITHM_ID,
    src: EOSINOPHILIA_SRC,
    label: "Eosinophilia Diagnostic Flowchart",
    category: "Anemia & Coagulation",
    description: "Diagnostic flowchart for eosinophilia — absolute eosinophil count ≥1500 per microliter, secondary causes, and hypereosinophilic syndrome branches",
    sourcePages: [{ label: "Eosinophilia", path: EOSINOPHILIA_HASH_PATH }],
  },
  {
    id: SGLT2_ERYTHROCYTOSIS_ID,
    src: SGLT2_ERYTHROCYTOSIS_SRC,
    label: "SGLT2 Inhibitors and Erythrocytosis",
    category: "Anemia & Coagulation",
    description: "SGLT2 inhibitor erythrocytosis — empagliflozin and dapagliflozin, EPO rise, marrow red-cell production, and hemoglobin change",
    sourcePages: [{ label: "Erythrocytosis / PV", path: SGLT2_ERYTHROCYTOSIS_SEARCH.path }],
  },
  {
    id: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID,
    src: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SRC,
    label: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_GALLERY_LABEL,
    category: "Anemia & Coagulation",
    description: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_GALLERY_DESCRIPTION,
    sourcePages: [{ label: "Erythrocytosis / PV", path: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SEARCH.path }],
  },
  {
    id: HYPERFERRITINEMIA_APPROACH_ID,
    src: HYPERFERRITINEMIA_APPROACH_SRC,
    label: HYPERFERRITINEMIA_APPROACH_GALLERY_LABEL,
    category: "Anemia & Coagulation",
    description: HYPERFERRITINEMIA_APPROACH_GALLERY_DESCRIPTION,
    sourcePages: [{ label: "Iron Calculator", path: HYPERFERRITINEMIA_APPROACH_SEARCH.path }],
  },
  {
    id: TMA_ALGORITHM_ID,
    src: TMA_SRC,
    label: TMA_GALLERY_LABEL,
    category: "Anemia & Coagulation",
    description: TMA_GALLERY_DESCRIPTION,
    sourcePages: [{ label: TMA_HEADING, path: TMA_HASH_PATH }],
  },
  {
    id: THROMBOCYTOSIS_ALGORITHM_ID,
    src: THROMBOCYTOSIS_SRC,
    label: THROMBOCYTOSIS_GALLERY_LABEL,
    category: "Anemia & Coagulation",
    description: THROMBOCYTOSIS_GALLERY_DESCRIPTION,
    sourcePages: [{ label: THROMBOCYTOSIS_HEADING, path: THROMBOCYTOSIS_HASH_PATH }],
  },
];


export const IMAGE_CATEGORIES = [...new Set(IMAGE_CATALOG.map((img) => img.category))];

export function imageGalleryHref(imageId: string): string {
  return `/images?image=${encodeURIComponent(imageId)}`;
}

/**
 * Resolve a deep link to a catalog entry: exact id, then a known alias, then a
 * loose label match (so pre-existing `?search=`-style links keep resolving).
 */
export function resolveImage(imageParam: string): ImageEntry | null {
  const q = imageParam.trim().toLowerCase();
  if (!q) return null;
  return (
    IMAGE_CATALOG.find((img) => img.id.toLowerCase() === q) ??
    IMAGE_CATALOG.find((img) => img.aliases?.some((a) => a.toLowerCase() === q)) ??
    IMAGE_CATALOG.find((img) => img.label.toLowerCase().includes(q)) ??
    null
  );
}

export function listCatalogImageIds(): string[] {
  return IMAGE_CATALOG.map((img) => img.id);
}
