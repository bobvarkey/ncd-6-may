import { useState, useEffect, useCallback } from 'react';
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import type { CBCValues, Sex, EvaluationResult } from './anemia/types';
import { evaluate } from './anemia/utils/anemia';
import CBCForm from './anemia/components/CBCForm';
import ClassificationCard from './anemia/components/ClassificationCard';
import DiscriminantTable from './anemia/components/DiscriminantTable';
import CausesPanel from './anemia/components/CausesPanel';
import ReferenceRanges from './anemia/components/ReferenceRanges';
import IronTherapy from './anemia/components/IronTherapy';
import IronCalculatorTabs from './anemia/components/IronCalculatorTabs';

import ThrombocytopeniaEvaluator from './anemia/components/ThrombocytopeniaEvaluator';
import BleedingClottingEvaluator from './anemia/components/BleedingClottingEvaluator';
import ESRInterpretation from './anemia/components/ESRInterpretation';
import Anticoagulants from './anemia/components/Anticoagulants';
import Erythrocytosis from './anemia/components/Erythrocytosis';
import { isSglt2ErythrocytosisHash, SGLT2_ERYTHROCYTOSIS_ID } from './anemia/components/sglt2Erythrocytosis';
import { isSglt2SynergisticErythrocytosisHash, SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID } from './anemia/components/sglt2SynergisticErythrocytosis';
import Eosinophilia from './anemia/components/Eosinophilia';
import { EOSINOPHILIA_ALGORITHM_ID, isEosinophiliaAlgorithmHash } from './anemia/components/eosinophiliaAlgorithm';
import TmaAlgorithm from './anemia/components/TmaAlgorithm';
import { TMA_ALGORITHM_ID, isTmaAlgorithmHash } from './anemia/components/tmaAlgorithm';
import ThrombocytosisAlgorithm from './anemia/components/ThrombocytosisAlgorithm';
import {
  THROMBOCYTOSIS_ALGORITHM_ID,
  isThrombocytosisAlgorithmHash,
} from './anemia/components/thrombocytosisAlgorithm';
import {
  HYPERFERRITINEMIA_APPROACH_GALLERY_LABEL,
  HYPERFERRITINEMIA_APPROACH_ID,
  isHyperferritinemiaApproachHash,
} from './anemia/components/hyperferritinemiaApproach';
import { Microscope, AlertTriangle } from 'lucide-react';
import { headerTabClass, headerTabListClass } from '@/lib/header-tabs';
import { ExportableTabPanel, usePageReset } from "@/components/ResultExport";
import TestSuggestionAlgorithm from './anemia/components/TestSuggestionAlgorithm';
import {
  FCM_HYPOPHOSPHATEMIA_REFERENCE_ID,
  useShowFcmHypophosphatemiaReference,
} from './anemia/components/fcmHypophosphatemiaReference';
import SectionImageLinks from "@/components/SectionImageLinks";

const EMPTY_CBC: CBCValues = { hgb: '', rbc: '', mcv: '', mch: '', mchc: '', rdw: '', hct: '' };

type Tab = 'anemia' | 'thrombocytopenia' | 'thrombocytosis' | 'bleeding-clotting' | 'iron' | 'esr' | 'anticoagulants' | 'erythrocytosis' | 'eosinophilia' | 'tma';

const BLOOD_TABS: { tab: Tab; label: string }[] = [
  { tab: 'anemia', label: 'Anemia Evaluator' },
  { tab: 'thrombocytopenia', label: 'Thrombocytopenia' },
  { tab: 'thrombocytosis', label: 'Thrombocytosis' },
  { tab: 'bleeding-clotting', label: 'Bleeding / Clotting' },
  { tab: 'iron', label: 'Iron Calculator' },
  { tab: 'esr', label: 'ESR' },
  { tab: 'erythrocytosis', label: 'Erythrocytosis / PV' },
  { tab: 'eosinophilia', label: 'Eosinophilia' },
  { tab: 'tma', label: 'Thrombotic microangiopathy' },
  { tab: 'anticoagulants', label: 'Anticoagulants' },
];

export default function Anemia() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const tabParam = searchParams.get('tab');
  const validTabs: Tab[] = ['anemia', 'thrombocytopenia', 'thrombocytosis', 'bleeding-clotting', 'iron', 'esr', 'anticoagulants', 'erythrocytosis', 'eosinophilia', 'tma'];
  const [, setHashTick] = useState(0);
  useEffect(() => {
    const sync = () => setHashTick((tick) => tick + 1);
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const hashOpensSglt2 = isSglt2ErythrocytosisHash(location.hash) || isSglt2ErythrocytosisHash(window.location.hash);
  const hashOpensSglt2Synergistic = isSglt2SynergisticErythrocytosisHash(location.hash) || isSglt2SynergisticErythrocytosisHash(window.location.hash);
  const hashOpensEosinophilia = isEosinophiliaAlgorithmHash(location.hash) || isEosinophiliaAlgorithmHash(window.location.hash);
  const hashOpensTma = isTmaAlgorithmHash(location.hash) || isTmaAlgorithmHash(window.location.hash);
  const hashOpensThrombocytosis = isThrombocytosisAlgorithmHash(location.hash) || isThrombocytosisAlgorithmHash(window.location.hash);
  const hashOpensHyperferritinemia = isHyperferritinemiaApproachHash(location.hash) || isHyperferritinemiaApproachHash(window.location.hash);
  const activeTab: Tab = hashOpensSglt2 || hashOpensSglt2Synergistic
    ? 'erythrocytosis'
    : hashOpensEosinophilia
      ? 'eosinophilia'
      : hashOpensTma
        ? 'tma'
        : hashOpensThrombocytosis
          ? 'thrombocytosis'
          : hashOpensHyperferritinemia
            ? 'iron'
            : validTabs.includes(tabParam as Tab) ? (tabParam as Tab) : 'anemia';
  const openFcmChartTab = useCallback(() => {
    navigate(`/anemia#${FCM_HYPOPHOSPHATEMIA_REFERENCE_ID}`, { replace: true });
  }, [navigate]);
  useShowFcmHypophosphatemiaReference(activeTab, openFcmChartTab);
  const [cbc, setCbc] = useState<CBCValues>(() => {
    try { const s = localStorage.getItem('ncd_anemia_cbc'); return s ? JSON.parse(s) : EMPTY_CBC; } catch { return EMPTY_CBC; }
  });
  const [sex, setSex] = useState<Sex>(() => {
    try { return (localStorage.getItem('ncd_anemia_sex') as Sex) || 'male'; } catch { return 'male'; }
  });
  const [result, setResult] = useState<EvaluationResult | null>(null);

  // Auto-save
  useEffect(() => { localStorage.setItem('ncd_anemia_cbc', JSON.stringify(cbc)); }, [cbc]);
  useEffect(() => { if (sex) localStorage.setItem('ncd_anemia_sex', sex); }, [sex]);

  function handleChange(field: keyof CBCValues, value: string) {
    setCbc(prev => ({ ...prev, [field]: value }));
    setResult(null);
  }

  function handleEvaluate() {
    setResult(evaluate(cbc, sex));
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }

  function handleSmartParse(values: Record<string, string>) {
    Object.entries(values).forEach(([key, value]) => {
      handleChange(key as keyof CBCValues, value);
    });
  }

  function handleReset() {
    setCbc(EMPTY_CBC);
    setResult(null);
  }

  // Shared page-level Reset button: clear this page's own saved values too.
  usePageReset(() => {
    try {
      localStorage.removeItem('ncd_anemia_cbc');
      localStorage.removeItem('ncd_anemia_sex');
    } catch { /* ignore */ }
    setCbc(EMPTY_CBC);
    setSex('male');
    setResult(null);
  });

  const hgbNum = parseFloat(cbc.hgb);
  const mcvNum = parseFloat(cbc.mcv);

  if (tabParam === 'ganzoni') {
    return <Navigate to="/anemia?tab=iron#ganzoni" replace />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-clip">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-sm">
              <Microscope className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground leading-tight">Hematology Evaluators</h1>
              <p className="text-xs text-muted-foreground leading-tight">CBC-based diagnostic decision-support tools</p>
            </div>
          </div>

          <nav className={`${headerTabListClass} overflow-x-auto overscroll-x-contain`} aria-label="Hematology sections">
            {BLOOD_TABS.map(({ tab, label }) => {
              const isActive = activeTab === tab;
              return (
                <Link
                  key={tab}
                  to={`/anemia?tab=${tab}`}
                  data-active={isActive}
                  className={headerTabClass('shrink-0')}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>


      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Disclaimer */}
        <div className="flex items-start gap-3 bg-amber-900/20 border border-amber-800/50 rounded-xl px-4 py-3 text-sm text-amber-300">
          <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-500" />
          <p>
            This tool is for <strong>educational and decision-support purposes only</strong>. Always correlate with clinical presentation.
          </p>
        </div>


        {activeTab === 'anemia' ? (
          <ExportableTabPanel title="Anemia Evaluator">
            <SectionImageLinks
              heading="Anemia charts"
              images={[
                "anemia-algorithm",
                "anemia-classification-mnemonic",
                "hemolytic-anemia-algorithm",
                "essential-thrombocythemia-algorithm",
                "polycythemia-vera-algorithm",
                "iron-profile-story",
              ]}
            />
            {/* Input form */}
            <CBCForm
              values={cbc}
              sex={sex}
              onChange={handleChange}
              onSexChange={setSex}
              onEvaluate={handleEvaluate}
              onReset={handleReset}
            />

            {/* Results */}
            {result && (
              <div id="results" className="space-y-5 pt-1">
                {result.missingFields.length > 0 && result.missingFields.includes('Hemoglobin') && (
                  <div className="flex items-center gap-2 text-sm text-amber-700 bg-warning/10 border border-amber-100 rounded-xl px-4 py-3">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                    Missing required fields: {result.missingFields.join(', ')}
                  </div>
                )}

                {result.classification.severity !== 'N/A' && (
                  <ClassificationCard
                    classification={result.classification}
                    hgb={hgbNum}
                    mcv={mcvNum}
                    sex={sex}
                    discriminantResults={result.discriminantResults}
                  />
                )}

                {result.classification.severity !== 'None' && result.classification.severity !== 'N/A' && (
                  <CausesPanel
                    morphology={result.classification.morphology}
                    severity={result.classification.severity}
                  />
                )}

                {/* Hemolytic Anemia Diagnostic Algorithm */}
                {result.classification.morphology === 'Normocytic' && (
                  <div className="bg-card rounded-2xl shadow-sm border border-border p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Microscope className="w-5 h-5 text-primary" />
                      <h2 className="text-lg font-semibold text-foreground">Hemolytic Anemia Diagnostic Algorithm</h2>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">
                      Stepwise approach for Coombs-negative hemolytic anemia workup. Click to view full size.
                    </p>
                    <a href="/images/hemolytic-anemia-algorithm.jpg" target="_blank" rel="noopener noreferrer" className="block rounded-lg overflow-hidden border border-border">
                      <img
                        src="/images/hemolytic-anemia-algorithm.jpg"
                        alt="Hemolytic Anemia Diagnostic Algorithm"
                        className="w-full h-auto object-contain"
                        loading="lazy"
                      />
                    </a>
                  </div>
                )}

                {/* Anemia Algorithm Reference Chart */}
                <div className="bg-card rounded-2xl shadow-sm border border-border p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Microscope className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">Anemia Algorithm — MCV-Based Classification</h2>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">
                    Diagnostic algorithm for classifying anemia by MCV — microcytic, normocytic, and macrocytic. Click to view full size.
                  </p>
                  <a href="/images/anemia-algorithm.jpg" target="_blank" rel="noopener noreferrer" className="block rounded-lg overflow-hidden border border-border">
                    <img
                      src="/images/anemia-algorithm.jpg"
                      alt="Anemia Algorithm — MCV-Based Classification"
                      className="w-full h-auto object-contain"
                      loading="lazy"
                    />
                  </a>
                </div>

                {/* Anemia Classification Mnemonic Chart */}
                <div className="bg-card rounded-2xl shadow-sm border border-border p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Microscope className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">Anemia Classification Mnemonics — TAILS / BIG FAT RBC / CHART / HALT</h2>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">
                    Classify by MCV first, then find the cause. Mnemonic-based reference for microcytic (TAILS), macrocytic (BIG FAT RBC), normocytic (CHART), and hemolytic (HALT) anemias. Click to view full size.
                  </p>
                  <a href="/images/anemia-classification-mnemonic.jpg" target="_blank" rel="noopener noreferrer" className="block rounded-lg overflow-hidden border border-border">
                    <img
                      src="/images/anemia-classification-mnemonic.jpg"
                      alt="Anemia Classification Mnemonics — TAILS / BIG FAT RBC / CHART / HALT"
                      className="w-full h-auto object-contain"
                      loading="lazy"
                    />
                  </a>
                </div>

                {/* Essential Thrombocythemia Algorithm */}
                <div className="bg-card rounded-2xl shadow-sm border border-border p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Microscope className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">Essential Thrombocythemia — Risk-Stratified Treatment</h2>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">
                    IPSET-thrombosis risk stratification and treatment algorithm for essential thrombocythemia. Click to view full size.
                  </p>
                  <a href="/images/essential-thrombocythemia-algorithm.jpg" target="_blank" rel="noopener noreferrer" className="block rounded-lg overflow-hidden border border-border">
                    <img
                      src="/images/essential-thrombocythemia-algorithm.jpg"
                      alt="Essential Thrombocythemia — Risk-Stratified Treatment Algorithm"
                      className="w-full h-auto object-contain"
                      loading="lazy"
                    />
                  </a>
                </div>

                {/* Polycythemia Vera Algorithm */}
                <div className="bg-card rounded-2xl shadow-sm border border-border p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Microscope className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">Polycythemia Vera — Risk-Stratified Treatment</h2>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">
                    Risk-stratified treatment algorithm for polycythemia vera — phlebotomy, aspirin, and cytoreductive therapy. Click to view full size.
                  </p>
                  <a href="/images/polycythemia-vera-algorithm.jpg" target="_blank" rel="noopener noreferrer" className="block rounded-lg overflow-hidden border border-border">
                    <img
                      src="/images/polycythemia-vera-algorithm.jpg"
                      alt="Polycythemia Vera — Risk-Stratified Treatment Algorithm"
                      className="w-full h-auto object-contain"
                      loading="lazy"
                    />
                  </a>
                </div>

                <DiscriminantTable
                  results={result.discriminantResults}
                  idaCount={result.idaCount}
                  thalCount={result.thalCount}
                  consensus={result.consensus}
                />
              </div>
            )}

            {/* Reference ranges */}
            <ReferenceRanges />

            {/* IV Iron Replacement */}
            <SectionImageLinks
              heading="FCM chart"
              images={[{ imageId: "fcm-hypophosphatemia", anchor: "fcm-hypophosphatemia" }]}
            />
            <IronTherapy />

            {/* Next Test Algorithm */}
            <TestSuggestionAlgorithm />
          </ExportableTabPanel>
        ) : activeTab === 'iron' ? (
          <ExportableTabPanel title="Iron Calculator">
            <SectionImageLinks
              heading="Iron charts"
              images={[
                "iron-profile-story",
                "ferritin-tsat-thresholds",
                "iron-transport-hepcidin",
                "iron-ice-cream-analogy",
                "iron-deficiency-stages",
                "rls-iron-algorithm-1",
                "rls-iron-algorithm-2",
                "rls-iron-treatment-combined",
                { imageId: "fcm-hypophosphatemia", anchor: "fcm-hypophosphatemia" },
                { imageId: HYPERFERRITINEMIA_APPROACH_ID, anchor: HYPERFERRITINEMIA_APPROACH_ID, label: HYPERFERRITINEMIA_APPROACH_GALLERY_LABEL },
              ]}
            />
            <IronCalculatorTabs />
          </ExportableTabPanel>

        ) : activeTab === 'bleeding-clotting' ? (
          <ExportableTabPanel title="Bleeding / Clotting">
            <SectionImageLinks
              heading="Bleeding and clotting charts"
              images={["bleed-algorithm", "thrombosis-algorithm", "dic-isth-score", "anticoagulation-reference"]}
            />
            <BleedingClottingEvaluator />
          </ExportableTabPanel>
        ) : activeTab === 'esr' ? (

          <ExportableTabPanel title="ESR">
            <ESRInterpretation />
          </ExportableTabPanel>
        ) : activeTab === 'anticoagulants' ? (
          <ExportableTabPanel title="Anticoagulants">
            <SectionImageLinks heading="Anticoagulation charts" images={["anticoagulation-reference"]} />
            <Anticoagulants />
          </ExportableTabPanel>
        ) : activeTab === 'erythrocytosis' ? (
          <ExportableTabPanel title="Erythrocytosis / PV">
            <SectionImageLinks
              heading="Erythrocytosis charts"
              images={[
                "erythrocytosis-approach",
                "erythrocytosis-molecular-key",
                "erythrocytosis-jak2-exon12",
                "erythrocytosis-mpn-mutations",
                "erythrocytosis-pv-vs-secondary",
                "erythrocytosis-management",
                "et-ipset-algorithm",
                "pv-treatment-algorithm",
                { imageId: SGLT2_ERYTHROCYTOSIS_ID, anchor: SGLT2_ERYTHROCYTOSIS_ID },
                { imageId: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID, anchor: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID },
              ]}
            />
            <Erythrocytosis />
          </ExportableTabPanel>
        ) : activeTab === 'eosinophilia' ? (
          <ExportableTabPanel title="Eosinophilia">
            <SectionImageLinks
              heading="Eosinophilia chart"
              images={[{ imageId: EOSINOPHILIA_ALGORITHM_ID, anchor: EOSINOPHILIA_ALGORITHM_ID }]}
            />
            <Eosinophilia />
          </ExportableTabPanel>
        ) : activeTab === 'tma' ? (
          <ExportableTabPanel title="Thrombotic microangiopathy">
            <SectionImageLinks
              heading="Thrombotic microangiopathy chart"
              images={[{ imageId: TMA_ALGORITHM_ID, anchor: TMA_ALGORITHM_ID }]}
            />
            <TmaAlgorithm />
          </ExportableTabPanel>
        ) : activeTab === 'thrombocytosis' ? (
          <ExportableTabPanel title="Thrombocytosis">
            <SectionImageLinks
              heading="Thrombocytosis chart"
              images={[{ imageId: THROMBOCYTOSIS_ALGORITHM_ID, anchor: THROMBOCYTOSIS_ALGORITHM_ID }]}
            />
            <ThrombocytosisAlgorithm />
          </ExportableTabPanel>
        ) : (
          <ExportableTabPanel title="Thrombocytopenia">
            <SectionImageLinks heading="Thrombocytopenia chart" images={["thrombocytopenia-algorithm"]} />
            <ThrombocytopeniaEvaluator />
          </ExportableTabPanel>
        )}
      </main>
    </div>
  );
}
