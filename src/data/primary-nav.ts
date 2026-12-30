import type { LucideIcon } from "lucide-react";
import {
  Activity, AirVent, Bandage, BookOpen, Bone, Brain, Bug, Calculator, Dna, Droplet, Droplets,
  Eye, Filter, Flame, Gem, Heart, Image, Microscope, Moon, Pill, Ruler, Search, Shield,
  Stethoscope, Sun, Syringe, Thermometer, Timer, TrendingDown, User, UtensilsCrossed, Weight, Zap,
} from "lucide-react";
import type { EntryTone } from "@/lib/entry-tones";

export type PrimaryNavItem = {
  path: string;
  label: string;
  icon: LucideIcon;
  tone: EntryTone;
  keywords?: string;
};

export type PrimaryNavSection = {
  id: string;
  label: string;
  tone: EntryTone;
  /** Optional header icon, rendered by CollapsibleHomeSections. */
  icon?: LucideIcon;
  items: PrimaryNavItem[];
};

/** Destinations previously exposed by the left TabNavigation sidebar. */
export const PRIMARY_NAV_SECTIONS: PrimaryNavSection[] = [
  {
    id: "core",
    label: "Cardiometabolic & endocrine",
    tone: "rose",
    items: [
      { path: "/diabetes", label: "Diabetes", icon: Droplets, tone: "teal", keywords: "ada glucose insulin" },
      { path: "/hypertension", label: "Hypertension", icon: Heart, tone: "rose", keywords: "bp esc" },
      { path: "/hypertension/secondary-htn", label: "Secondary HTN", icon: Search, tone: "fuchsia", keywords: "workup" },
      { path: "/lipids", label: "Lipids", icon: Droplet, tone: "amber", keywords: "ascvd ldl" },
      { path: "/metabolic-syndrome", label: "Metabolic Syndrome", icon: Ruler, tone: "orange", keywords: "mets ncep atp iii idf waist triglycerides hdl glucose criteria" },
      { path: "/liver", label: "Liver", icon: Dna, tone: "lime", keywords: "masld nafld fib-4 meld child-pugh auto-calc" },
      { path: "/thyroid", label: "Thyroid", icon: Microscope, tone: "orange", keywords: "tsh" },
      { path: "/steroid-taper", label: "Steroid Taper", icon: TrendingDown, tone: "amber", keywords: "glucocorticoid prednisolone adrenal hpa" },
      { path: "/obesity/bmi-calculator", label: "Body weight issues", icon: Weight, tone: "violet", keywords: "bmi" },
      { path: "/obesity/glp1-dosing", label: "GLP-1 Doses & Schedules", icon: Syringe, tone: "indigo", keywords: "semaglutide tirzepatide" },
      { path: "/glp1-screening", label: "GLP-1 Screening", icon: Eye, tone: "sky", keywords: "naion retinopathy" },
    ],
  },
  {
    id: "renal-blood",
    label: "Renal, blood & electrolytes",
    tone: "orange",
    items: [
      { path: "/aki-criteria", label: "AKI / AKD Criteria", icon: Activity, tone: "orange", keywords: "kdigo rifle" },
      { path: "/renal-dosing", label: "Renal", icon: Filter, tone: "amber", keywords: "egfr dosing" },
      { path: "/gfr-calculator", label: "KDIGO eGFR", icon: Calculator, tone: "cyan", keywords: "ckd-epi bsa kidney function" },
      { path: "/anemia", label: "Blood", icon: Droplet, tone: "rose", keywords: "anemia iron" },
      { path: "/anemia?tab=anemia", label: "Anemia Evaluator", icon: Droplet, tone: "fuchsia" },
      { path: "/anemia?tab=thrombocytopenia", label: "Thrombocytopenia", icon: Bandage, tone: "violet" },
      { path: "/anemia?tab=thrombocytosis", label: "Thrombocytosis", icon: Bandage, tone: "amber", keywords: "thrombocythemia high platelets essential thrombocythemia ET MPN JAK2 CALR MPL acquired von Willebrand" },
      { path: "/anemia?tab=bleeding-clotting", label: "Bleeding / Clotting", icon: Bandage, tone: "orange" },
      { path: "/anemia?tab=iron", label: "Iron Calculator", icon: Syringe, tone: "amber", keywords: "ferritin tsat ganzoni" },
      { path: "/anemia?tab=esr", label: "ESR", icon: Timer, tone: "slate" },
      { path: "/anemia?tab=erythrocytosis", label: "Erythrocytosis / PV", icon: Droplet, tone: "rose", keywords: "polycythemia polycythaemia erythrocytosis JAK2 EPO" },
      { path: "/anemia?tab=eosinophilia", label: "Eosinophilia", icon: Microscope, tone: "fuchsia", keywords: "eosinophil hypereosinophilic HES EGPA tryptase IgE" },
      { path: "/anemia?tab=tma", label: "Thrombotic microangiopathy", icon: Droplet, tone: "rose", keywords: "TMA TTP HUS aHUS ADAMTS13 eculizumab MAHA" },
      { path: "/anemia?tab=anticoagulants", label: "Anticoagulants", icon: Pill, tone: "indigo" },
      { path: "/electrolytes", label: "Electrolytes", icon: Zap, tone: "violet" },
      { path: "/hyponatremia", label: "Hyponatremia", icon: Droplet, tone: "sky" },
      { path: "/hypernatremia", label: "Hypernatremia", icon: Thermometer, tone: "orange" },
      { path: "/hyperkalemia", label: "Hyperkalemia", icon: Zap, tone: "rose" },
      { path: "/hypokalemia", label: "Hypokalemia", icon: Zap, tone: "lime" },
      { path: "/hypocalcemia", label: "Hypocalcemia", icon: Bone, tone: "teal" },
      { path: "/hypercalcemia", label: "Hypercalcemia", icon: Flame, tone: "amber" },
      { path: "/hypomagnesemia", label: "Hypomagnesemia", icon: Bone, tone: "cyan" },
      { path: "/hypermagnesemia", label: "Hypermagnesemia", icon: Gem, tone: "indigo" },
      { path: "/hypophosphatemia", label: "Hypophosphatemia", icon: Bone, tone: "lime" },
      { path: "/hyperphosphatemia", label: "Hyperphosphatemia", icon: Gem, tone: "fuchsia" },
      { path: "/bladder-urology", label: "Bladder & Urology", icon: Droplets, tone: "violet", keywords: "bladder overactive retention bph luts mirabegron oxybutynin bethanechol tamsulosin incontinence" },
    ],
  },
  {
    id: "bone",
    label: "Bone health",
    tone: "rose",
    items: [
      { path: "/osteoporosis", label: "Bone health / Osteoporosis", icon: Bone, tone: "lime", keywords: "dxa frax t-score bone seiomm nogg fracture" },
      { path: "/bone-health", label: "Bone Health", icon: Bone, tone: "rose", keywords: "osteoporosis fracture risk assessment romosozumab teriparatide denosumab bisphosphonate" },
      { path: "/vitamin-d", label: "Vitamin D", icon: Sun, tone: "amber" },
    ],
  },
  {
    id: "general",
    label: "Respiratory, infection & general",
    tone: "cyan",
    items: [
      { path: "/respiratory", label: "Asthma and COPD", icon: AirVent, tone: "cyan", keywords: "gold" },
      { path: "/fatigue", label: "Fatigue", icon: Moon, tone: "slate" },
      { path: "/infections", label: "Infections", icon: Bug, tone: "rose" },
      { path: "/acute-diarrhoea", label: "Diarrhoea and constipation", icon: UtensilsCrossed, tone: "amber" },
      { path: "/food-poisoning", label: "Food Poisoning", icon: UtensilsCrossed, tone: "orange" },
      { path: "/pep", label: "Post exposure prophylaxis (PEP)", icon: Shield, tone: "indigo" },
      { path: "/adult-vaccinations", label: "Vaccinations", icon: Syringe, tone: "teal" },
      { path: "/geriatrics", label: "Geriatrics", icon: User, tone: "violet" },
      { path: "/frailty-calculator", label: "Frailty Calculator", icon: User, tone: "fuchsia" },
      { path: "/vaccine-calculator", label: "Vaccine Calculator", icon: Syringe, tone: "emerald" },
      { path: "/perioperative-calculators", label: "Perioperative Scores", icon: Stethoscope, tone: "indigo", keywords: "rcri asa mallampati caprini apgar stop-bang" },
      { path: "/perioperative-calculators#csdh", label: "cSDH", icon: Brain, tone: "violet", keywords: "chronic subdural hematoma perioperative plan neurosurgery" },
    ],
  },
  {
    id: "womens-health",
    label: "Women's health",
    tone: "fuchsia",
    items: [
      { path: "/women-health?tab=pmos", label: "PMOS / PCOS", icon: Stethoscope, tone: "fuchsia" },
      { path: "/women-health?tab=hrt", label: "HRT Algorithm", icon: Heart, tone: "rose" },
    ],
  },
  {
    id: "reference",
    label: "Reference",
    tone: "slate",
    items: [
      { path: "/calculators", label: "Common Calculators", icon: Calculator, tone: "cyan", keywords: "bland cts carpal tunnel nerve conduction grading apb cmap house brackmann facial palsy abi ankle brachial index pad ceap chronic venous disease varicose veins" },
      { path: "/images", label: "Images", icon: Image, tone: "sky", keywords: "figures diagrams" },
      { path: "/glossary", label: "Clinical Glossary", icon: BookOpen, tone: "slate" },
    ],
  },
];
