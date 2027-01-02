/** Global search (cmd+K) for jumping to any calculator */
import { useEffect, useState, useMemo, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Calculator, FileText, X, ArrowRight } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { POLYCYTHEMIA_SEARCH } from "@/pages/anemia/components/polycythemiaPathway";
import { SGLT2_ERYTHROCYTOSIS_SEARCH } from "@/pages/anemia/components/sglt2Erythrocytosis";
import { SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SEARCH } from "@/pages/anemia/components/sglt2SynergisticErythrocytosis";
import { HYPERFERRITINEMIA_APPROACH_SEARCH } from "@/pages/anemia/components/hyperferritinemiaApproach";
import { EOSINOPHILIA_SEARCH } from "@/pages/anemia/components/eosinophiliaAlgorithm";
import { TMA_SEARCH } from "@/pages/anemia/components/tmaAlgorithm";
import { THROMBOCYTOSIS_SEARCH } from "@/pages/anemia/components/thrombocytosisAlgorithm";
import { COAGULATION_PATTERNS_SEARCH } from "@/pages/anemia/components/coagulationPatternsData";
import { CAROTID_FEMORAL_PLAQUE_ULTRASOUND_SEARCH } from "@/components/lipids/CarotidFemoralPlaqueUltrasound";
import { CORONARY_CALCIUM_SCORING_SEARCH } from "@/pages/lipids/coronaryCalciumScoring";
import { RESISTANT_HTN_STEPWISE_SEARCH } from "@/pages/hypertension/resistantHtnStepwise";
import { RESISTANT_HTN_ADD_ON_SEARCH } from "@/pages/hypertension/resistantHtnAddOn";
import {
  HYPONATREMIA_ADH_DEPENDENT_SEARCH,
  HYPONATREMIA_OSMOLALITY_VOLUME_SEARCH,
} from "@/pages/hyponatremiaFigures";
import { PRIMARY_ALDOSTERONISM_REFERENCE_SEARCH } from "@/components/hypertension/primaryAldosteronismReference";
import { ADA_2027_HTN_DIABETES_SEARCH } from "@/pages/hypertension/ada2027HtnDiabetes";
import { DKA_CLINICAL_REFERENCE_CHART_SEARCH } from "@/components/diabetes/dkaClinicalReferenceCharts";
import { BLADDER_PHARMACOLOGY_REFERENCE_SEARCH } from "@/components/bladder/bladderPharmacologyReference";
import { VACCINES_BEFORE_BIOLOGIC_SEARCH } from "@/components/vaccines/vaccinesBeforeBiologicReference";
import { FCM_HYPOPHOSPHATEMIA_REFERENCE_SEARCH } from "@/pages/anemia/components/fcmHypophosphatemiaReference";
import { USG_VISCERAL_FAT_SEARCH } from "@/calculators/obesity/UsgVisceralFat";
import { SUBCLINICAL_HYPERTHYROIDISM_SEARCH } from "@/calculators/thyroid/subclinicalHyperthyroidism";

interface SearchItem {
  id: string;
  label: string;
  category: "calculator" | "guideline" | "page";
  path: string;
  keywords?: string[];
}

// All searchable routes
export const SEARCH_ITEMS: SearchItem[] = [
  // Calculators
  { id: "diabetes", label: "Diabetes Medication Algorithm", category: "calculator", path: "/diabetes", keywords: ["glucose", "a1c", "metformin", "GLP1", "diabetes"] },
  { id: "hypo-risk", label: "Hypoglycemia Risk Score", category: "calculator", path: "/hypo-risk", keywords: ["hypoglycemia", "low blood sugar"] },
  { id: "insulin-titration", label: "Insulin Titration", category: "calculator", path: "/insulin-titration", keywords: ["insulin", "insulin dosing"] },
  { id: "sliding-scale", label: "Sliding Scale Insulin", category: "calculator", path: "/sliding-scale", keywords: ["sliding scale", "insulin scale"] },
  { id: "renal-dosing", label: "Renal Dose Adjustment", category: "calculator", path: "/renal-dosing", keywords: ["creatinine", "renal", "kidney dose", "gfr dosing"] },
  { id: "htn", label: "Hypertension Treatment Algorithm", category: "calculator", path: "/hypertension", keywords: ["blood pressure", "bp", "hypertension"] },
  { id: ADA_2027_HTN_DIABETES_SEARCH.id, label: ADA_2027_HTN_DIABETES_SEARCH.label, category: "page", path: ADA_2027_HTN_DIABETES_SEARCH.path, keywords: [...ADA_2027_HTN_DIABETES_SEARCH.keywords] },
  { id: RESISTANT_HTN_STEPWISE_SEARCH.id, label: RESISTANT_HTN_STEPWISE_SEARCH.label, category: "page", path: RESISTANT_HTN_STEPWISE_SEARCH.path, keywords: [...RESISTANT_HTN_STEPWISE_SEARCH.keywords] },
  { id: RESISTANT_HTN_ADD_ON_SEARCH.id, label: RESISTANT_HTN_ADD_ON_SEARCH.label, category: "page", path: RESISTANT_HTN_ADD_ON_SEARCH.path, keywords: [...RESISTANT_HTN_ADD_ON_SEARCH.keywords] },
  { id: HYPONATREMIA_OSMOLALITY_VOLUME_SEARCH.id, label: HYPONATREMIA_OSMOLALITY_VOLUME_SEARCH.label, category: "page", path: HYPONATREMIA_OSMOLALITY_VOLUME_SEARCH.path, keywords: [...HYPONATREMIA_OSMOLALITY_VOLUME_SEARCH.keywords] },
  { id: HYPONATREMIA_ADH_DEPENDENT_SEARCH.id, label: HYPONATREMIA_ADH_DEPENDENT_SEARCH.label, category: "page", path: HYPONATREMIA_ADH_DEPENDENT_SEARCH.path, keywords: [...HYPONATREMIA_ADH_DEPENDENT_SEARCH.keywords] },
  { id: "secondary-htn", label: "Secondary Hypertension Evaluation", category: "calculator", path: "/hypertension/secondary-htn", keywords: ["secondary hypertension", "reninoma", "aldosteronism", "pheochromocytoma", "cushing", "sleep apnea", "renal artery stenosis", "secondary cause"] },
  { id: "reninoma", label: "Reninoma Workup (JG Cell Tumor)", category: "calculator", path: "/hypertension/secondary-htn", keywords: ["reninoma", "juxtaglomerular", "renin", "renal vein sampling", "wolley", "high renin", "JG cell"] },
  { id: "gfr", label: "GFR Calculator (CKD-EPI)", category: "calculator", path: "/gfr-calculator", keywords: ["kidney", "creatinine", "gfr", "egfr"] },
  { id: "drug-interactions", label: "Drug Interactions", category: "calculator", path: "/drug-interactions", keywords: ["interaction", "drug interaction", "ddi"] },
  { id: "lipid-panel", label: "Lipid Panel Analysis", category: "calculator", path: "/lipids", keywords: ["cholesterol", "ldl", "hdl", "lipids"] },
  { id: "primary-aldosteronism", label: "Primary Aldosteronism Workup", category: "calculator", path: "/hypertension/secondary-htn", keywords: ["aldosteronism", "conn", "arr", "aldosterone", "renin ratio", "hypokalemia", "adrenal"] },
  { id: PRIMARY_ALDOSTERONISM_REFERENCE_SEARCH.id, label: PRIMARY_ALDOSTERONISM_REFERENCE_SEARCH.label, category: "page", path: PRIMARY_ALDOSTERONISM_REFERENCE_SEARCH.path, keywords: [...PRIMARY_ALDOSTERONISM_REFERENCE_SEARCH.keywords] },
  ...DKA_CLINICAL_REFERENCE_CHART_SEARCH.map((entry) => ({ id: entry.id, label: entry.label, category: "page" as const, path: entry.path, keywords: [...entry.keywords] })),
  { id: VACCINES_BEFORE_BIOLOGIC_SEARCH.id, label: VACCINES_BEFORE_BIOLOGIC_SEARCH.label, category: "page", path: VACCINES_BEFORE_BIOLOGIC_SEARCH.path, keywords: [...VACCINES_BEFORE_BIOLOGIC_SEARCH.keywords] },
  { id: "pheochromocytoma", label: "Pheochromocytoma / Paraganglioma (PPGL) Workup", category: "calculator", path: "/hypertension/secondary-htn", keywords: ["pheochromocytoma", "metanephrines", "adrenal tumor", "catecholamine", "paraganglioma", "ppgl", "pcc", "pgl"] },
  { id: "cushings", label: "Cushing's Syndrome Workup", category: "calculator", path: "/hypertension/secondary-htn", keywords: ["cushing", "cortisol", "dexamethasone", "adrenal", "pituitary"] },
  { id: "macs", label: "MACS (Mild Autonomous Cortisol Secretion)", category: "page", path: "/hypertension/secondary-htn", keywords: ["macs", "mild autonomous cortisol secretion", "subclinical cushing", "subclinical hypercortisolism", "dst", "cortisol"] },
  { id: "glossary", label: "Clinical Glossary", category: "page", path: "/glossary", keywords: ["glossary", "definitions", "synonyms", "acronyms", "macs", "dst"] },
  { id: "sleep-apnea", label: "Sleep Apnea Screening", category: "calculator", path: "/hypertension/secondary-htn", keywords: ["sleep apnea", "osa", "polysomnography", "cpap", "snoring"] },
  { id: "ascvd", label: "ASCVD Risk Calculator", category: "calculator", path: "/ascvd-risk", keywords: ["cardiovascular", "heart risk", "heart score", "ascvd"] },
  { id: CAROTID_FEMORAL_PLAQUE_ULTRASOUND_SEARCH.id, label: CAROTID_FEMORAL_PLAQUE_ULTRASOUND_SEARCH.label, category: "page", path: CAROTID_FEMORAL_PLAQUE_ULTRASOUND_SEARCH.path, keywords: [...CAROTID_FEMORAL_PLAQUE_ULTRASOUND_SEARCH.keywords] },
  { id: CORONARY_CALCIUM_SCORING_SEARCH.id, label: CORONARY_CALCIUM_SCORING_SEARCH.label, category: "page", path: CORONARY_CALCIUM_SCORING_SEARCH.path, keywords: [...CORONARY_CALCIUM_SCORING_SEARCH.keywords] },
  { id: "obesity-bmi", label: "BMI Calculator", category: "calculator", path: "/obesity/bmi-calculator", keywords: ["weight", "bmi", "body mass index"] },
  { id: "waist-height", label: "Waist-to-Height Ratio", category: "calculator", path: "/obesity/waist-height-ratio", keywords: ["waist", "waist height", "waist ratio"] },
  { id: "visceral-fat-us", label: "Visceral Fat Ultrasound", category: "calculator", path: "/obesity/visceral-fat-ultrasound", keywords: ["visceral fat", "vat", "subcutaneous fat", "ultrasound", "intra-abdominal fat"] },
  { id: USG_VISCERAL_FAT_SEARCH.id, label: USG_VISCERAL_FAT_SEARCH.label, category: "page", path: USG_VISCERAL_FAT_SEARCH.path, keywords: [...USG_VISCERAL_FAT_SEARCH.keywords] },
  { id: "glp1-assessment", label: "GLP-1 Assessment Calculator", category: "calculator", path: "/obesity/glp1-assessment", keywords: ["glp1", "semaglutide", "tirzepatide", "liraglutide", "eligibility", "titration"] },
  { id: "glp1-screener", label: "GLP-1 RA 3-Step Easy Screener", category: "calculator", path: "/obesity/glp1-screener", keywords: ["glp1", "screener", "triage", "pre-initiation", "eligibility", "safety", "start plan"] },
  { id: "glp1", label: "GLP-1 Agonist Selection", category: "calculator", path: "/obesity/glp1-obesity", keywords: ["wegovy", "ozempic", "glp1", "semaglutide"] },
  { id: "copd", label: "COPD/GOLD Assessment", category: "calculator", path: "/respiratory", keywords: ["asthma", "gold", "copd", "lung function"] },
  { id: "anemia", label: "Anemia Workup", category: "calculator", path: "/anemia", keywords: ["hemoglobin", "anemia", "mcv", "iron deficiency"] },
  { id: "thyroid", label: "Thyroid Calculator", category: "calculator", path: "/thyroid", keywords: ["tsh", "thyroid", "t4", "t3"] },
  { id: SUBCLINICAL_HYPERTHYROIDISM_SEARCH.id, label: SUBCLINICAL_HYPERTHYROIDISM_SEARCH.label, category: "page", path: SUBCLINICAL_HYPERTHYROIDISM_SEARCH.path, keywords: [...SUBCLINICAL_HYPERTHYROIDISM_SEARCH.keywords] },
  { id: "steroid-taper", label: "Steroid Taper", category: "calculator", path: "/steroid-taper", keywords: ["steroid", "taper", "glucocorticoid", "prednisolone", "prednisone", "adrenal", "cortisol", "hpa"] },
  { id: "iron", label: "Iron Calculator", category: "calculator", path: "/anemia?tab=iron", keywords: ["ferritin", "iron", "tsat", "iron deficiency", "ganzoni", "iron deficit"] },
  { id: "osteoporosis", label: "Bone health / Osteoporosis", category: "calculator", path: "/osteoporosis", keywords: ["osteoporosis", "bone", "dxa", "frax", "t-score", "fracture", "denosumab", "bisphosphonate", "seiomm", "nogg"] },
  { id: "bone-health", label: "Bone Health", category: "page", path: "/bone-health", keywords: ["bone health", "osteoporosis", "fracture", "romosozumab", "teriparatide", "denosumab", "bisphosphonate"] },
  { id: FCM_HYPOPHOSPHATEMIA_REFERENCE_SEARCH.id, label: FCM_HYPOPHOSPHATEMIA_REFERENCE_SEARCH.label, category: "page", path: FCM_HYPOPHOSPHATEMIA_REFERENCE_SEARCH.path, keywords: [...FCM_HYPOPHOSPHATEMIA_REFERENCE_SEARCH.keywords] },
  { id: HYPERFERRITINEMIA_APPROACH_SEARCH.id, label: HYPERFERRITINEMIA_APPROACH_SEARCH.label, category: "page", path: HYPERFERRITINEMIA_APPROACH_SEARCH.path, keywords: [...HYPERFERRITINEMIA_APPROACH_SEARCH.keywords] },
  { id: POLYCYTHEMIA_SEARCH.id, label: POLYCYTHEMIA_SEARCH.label, category: "page", path: POLYCYTHEMIA_SEARCH.path, keywords: [...POLYCYTHEMIA_SEARCH.keywords] },
  { id: SGLT2_ERYTHROCYTOSIS_SEARCH.id, label: SGLT2_ERYTHROCYTOSIS_SEARCH.label, category: "page", path: SGLT2_ERYTHROCYTOSIS_SEARCH.path, keywords: [...SGLT2_ERYTHROCYTOSIS_SEARCH.keywords] },
  { id: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SEARCH.id, label: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SEARCH.label, category: "page", path: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SEARCH.path, keywords: [...SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SEARCH.keywords] },
  { id: EOSINOPHILIA_SEARCH.id, label: EOSINOPHILIA_SEARCH.label, category: "page", path: EOSINOPHILIA_SEARCH.path, keywords: [...EOSINOPHILIA_SEARCH.keywords] },
  { id: TMA_SEARCH.id, label: TMA_SEARCH.label, category: "page", path: TMA_SEARCH.path, keywords: [...TMA_SEARCH.keywords] },
  { id: THROMBOCYTOSIS_SEARCH.id, label: THROMBOCYTOSIS_SEARCH.label, category: "page", path: THROMBOCYTOSIS_SEARCH.path, keywords: [...THROMBOCYTOSIS_SEARCH.keywords] },
  { id: COAGULATION_PATTERNS_SEARCH.id, label: COAGULATION_PATTERNS_SEARCH.label, category: "page", path: COAGULATION_PATTERNS_SEARCH.path, keywords: [...COAGULATION_PATTERNS_SEARCH.keywords] },
  { id: "liver", label: "Liver", category: "calculator", path: "/liver", keywords: ["liver", "hepatic", "lft", "fib-4", "fib4", "apri", "nfs", "meld", "child-pugh", "auto-calc", "masld", "nafld"] },
  { id: "metabolic-syndrome", label: "Metabolic Syndrome Criteria", category: "calculator", path: "/metabolic-syndrome", keywords: ["metabolic syndrome", "mets", "syndrome x", "ncep", "atp iii", "idf", "south asian", "waist", "triglycerides", "hdl", "fasting glucose"] },
  // Guidelines (placeholder - could expand)
  { id: "ada-guidelines", label: "ADA Standards of Care 2024", category: "guideline", path: "/about", keywords: ["diabetes", "guideline"] },
  { id: "esc-guidelines", label: "ESC Cardiovascular Guidelines", category: "guideline", path: "/about", keywords: ["hypertension", "lipids"] },
  // Pages
  { id: "home", label: "Homepage", category: "page", path: "/home" },
  { id: "about", label: "About / Help", category: "page", path: "/about" },
  { id: BLADDER_PHARMACOLOGY_REFERENCE_SEARCH.id, label: BLADDER_PHARMACOLOGY_REFERENCE_SEARCH.label, category: "page", path: BLADDER_PHARMACOLOGY_REFERENCE_SEARCH.path, keywords: [...BLADDER_PHARMACOLOGY_REFERENCE_SEARCH.keywords] },
];

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  // Filter results based on query
  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return SEARCH_ITEMS.slice(0, 8);
    return SEARCH_ITEMS.filter(item => 
      item.label.toLowerCase().includes(q) ||
      item.keywords?.some(k => k.includes(q))
    ).slice(0, 8);
  }, [query]);

  // Keyboard shortcut to open
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Navigate with keyboard
  const handleSelect = useCallback((item: SearchItem) => {
    setIsOpen(false);
    setQuery("");
    navigate(item.path);
  }, [navigate]);

  // Keyboard nav
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex(i => (i + 1) % results.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex(i => (i - 1 + results.length) % results.length);
      } else if (e.key === "Enter" && results[selectedIndex]) {
        e.preventDefault();
        handleSelect(results[selectedIndex]);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, results, selectedIndex, handleSelect]);

  // Reset selection when results change
  useEffect(() => setSelectedIndex(0), [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
      
      {/* Modal */}
      <div className="relative w-full max-w-xl mx-4 bg-card rounded-xl border border-border shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Search className="w-5 h-5 text-muted-foreground shrink-0" />
          <input
            type="text"
            placeholder="Search calculators, guidelines..."
            className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
          />
          <span className="text-xs text-muted-foreground shrink-0 hidden sm:inline">Esc</span>
          <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-muted rounded">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto py-2">
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center text-muted-foreground">
              No results found
            </div>
          ) : (
            <ul className="space-y-1 px-2">
              {results.map((item, i) => (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                      i === selectedIndex ? "bg-primary/10 text-primary" : "hover:bg-muted text-foreground"
                    }`}
                  >
                    {item.category === "calculator" ? (
                      <Calculator className="w-4 h-4 text-muted-foreground shrink-0" />
                    ) : item.category === "guideline" ? (
                      <FileText className="w-4 h-4 text-muted-foreground shrink-0" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-muted-foreground shrink-0" />
                    )}
                    <span className="flex-1 truncate">{item.label}</span>
                    <span className={`header-chip header-chip-${item.category} shrink-0`}>
                      {item.category}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer hint */}
        <div className="px-4 py-2 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
          <span><kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">↑↓</kbd> navigate</span>
          <span><kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">↵</kbd> select</span>
        </div>
      </div>
    </div>
  );
}

/** Hook to track recently used calculators */
export function useRecentPages(maxItems = 5) {
  const [recent, setRecent] = useLocalStorage<string[]>("ncd_recent_pages", []);
  const addRecent = (path: string) => {
    setRecent(prev => {
      const filtered = prev.filter(p => p !== path);
      return [path, ...filtered].slice(0, maxItems);
    });
  };
  return { recent, addRecent };
}

/** Hook to track favorite calculators */
export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<string[]>("ncd_favorite_pages", []);
  const toggle = (path: string) => {
    setFavorites(prev => 
      prev.includes(path) 
        ? prev.filter(p => p !== path)
        : [...prev, path]
    );
  };
  return { favorites, toggle };
}