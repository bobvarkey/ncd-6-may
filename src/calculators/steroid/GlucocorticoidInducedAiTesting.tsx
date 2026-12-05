import { AlertTriangle, ChevronDown, ClipboardCheck } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const PHYSIOLOGIC_EQUIVALENTS = [
  "Hydrocortisone: 15–25 mg/day",
  "Prednisone or prednisolone: 4–6 mg/day",
  "Methylprednisolone: 3–5 mg/day",
  "Dexamethasone: 0.25–0.5 mg/day",
];

const SAMPLING_RULES = [
  "Test only at physiologic dose when aiming to stop (R2.6); not while on a supraphysiologic dose or when glucocorticoid is still needed for disease (R2.4).",
  "Do not stop glucocorticoids for days before testing. Draw at 08:00–09:00, at least 24 hours since the last glucocorticoid dose.",
  "Washout duration for long-acting agents is not specified in the source. Switch dexamethasone/betamethasone to prednisone or hydrocortisone first (R2.5), or involve endocrinology.",
  "Thresholds derive from specific assays. View cortisol as a continuum and use laboratory-specific cutoffs.",
  "Waking salivary cortisol/cortisone is proposed as promising, but is not yet standard.",
  "High CBG (pregnancy or oral estrogen) can make total cortisol falsely high; low CBG (cirrhosis, nephrotic syndrome or malnutrition) can make it falsely low.",
  "Circadian disruption (night shift, jet lag or severe insomnia) can make morning cortisol falsely low.",
  "Source caveat: prednisolone may cross-react in some cortisol immunoassays (general-knowledge note in the supplied source, not retrieved).",
];

const PATHWAY = [
  {
    id: "G1",
    title: "Suspected adrenal crisis?",
    detail: "Assess for hemodynamic instability, vomiting or diarrhea.",
    branches: [
      "Yes → Parenteral glucocorticoid and fluid resuscitation. Consider crisis regardless of glucocorticoid type, route or dose; test later (R3.2).",
      "No → Assess course duration (G2).",
    ],
    critical: true,
  },
  {
    id: "G2",
    title: "Glucocorticoid course duration",
    detail: "Short term = <3–4 weeks. Long term = >3–4 weeks AND dose above physiologic equivalent.",
    branches: [
      "<3–4 weeks → No taper and no testing; stop glucocorticoid (R2.1).",
      ">3–4 weeks → Assess current status (G3).",
    ],
  },
  {
    id: "G3",
    title: "Current status",
    branches: [
      "Supraphysiologic dose or disease still needs glucocorticoid → Do not routinely test for AI. Continue GC; taper only when disease is controlled. Consider withdrawal syndrome; if severe, return to the last tolerated dose and slow the taper. Switch long-acting dexamethasone/betamethasone to prednisone or hydrocortisone when able (R2.2–R2.5).",
      "At physiologic dose and aiming to stop → Choose strategy (G4).",
    ],
    next: "G3a — Taper supraphysiologic dose to ~4–6 mg prednisone equivalent; faster in the supraphysiologic range and slower near physiologic dose → G4.",
  },
  {
    id: "G4",
    title: "Choose strategy at physiologic dose",
    branches: [
      "A — Continue gradual taper with clinical monitoring. Monitor for AI signs and symptoms; these overlap with the underlying disease (R2.6) → G7.",
      "B — Obtain morning serum cortisol → G5.",
    ],
  },
  {
    id: "G5",
    title: "Morning serum cortisol",
    detail: "Use the sampling rules below. First-line test; dynamic testing is not routinely recommended (R2.8). Reference R2.7 → G6.",
  },
  {
    id: "G6",
    title: "Morning cortisol interpretation",
    branches: [
      ">300 nmol/L or >10 µg/dL → HPA axis recovered; stop glucocorticoid safely.",
      "150–300 nmol/L or 5–10 µg/dL → Indeterminate; recovery is possible but uncertain. Continue physiologic GC and repeat morning cortisol in weeks to months (loop to G5), then reassess (G7). A dynamic cosyntropin test may be considered in this band (secondary editorial report of expert view).",
      "<150 nmol/L or <5 µg/dL → Likely persistent AI. Continue physiologic GC and repeat after a few months (editorial: 1–6 months; loop to G5), then reassess (G7).",
    ],
  },
  {
    id: "G7",
    title: "No HPA recovery after 1 year on physiologic dose, or history of adrenal crisis?",
    branches: [
      "Yes → Refer to endocrinology (R2.11).",
      "No → Continue the current pathway and provide patient education on sick-day rules.",
    ],
  },
  {
    id: "G8",
    title: "Dynamic test — optional, not routine",
    detail: "R2.8: very-low-quality evidence. If an endocrinologist elects cosyntropin 250 µg testing, measure cortisol at 30 and 60 minutes. Peak <500 nmol/L (<18.1 µg/dL), assay-dependent, indicates AI; it may be falsely normal after short courses. It may help when CBG is altered or circadian rhythm is disrupted. See the ACTH stimulation-test section.",
  },
] as const;

const HIGH_RISK = [
  "Non-oral glucocorticoid with symptoms of AI",
  "Multiple glucocorticoid formulations simultaneously",
  "High-dose inhaled/topical glucocorticoid, or inhaled/topical use >1 year",
  "Intra-articular injection within the prior 2 months",
  "Strong CYP3A4 inhibitor co-treatment",
  "Exogenous Cushing features: assume glucocorticoid-induced AI",
];

export default function GlucocorticoidInducedAiTesting() {
  return (
    <Collapsible>
      <Card id="gc-induced-ai-testing" className="scroll-mt-24 border-amber-500/30">
        <CardHeader className="py-3">
          <CollapsibleTrigger asChild>
            <button type="button" className="flex w-full items-center justify-between gap-3 text-left transition-colors hover:text-primary">
              <span className="flex items-center gap-2">
                <ClipboardCheck className="h-4 w-4 text-amber-600" />
                <span className="text-base font-semibold">Glucocorticoid-induced AI: testing and taper</span>
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
            </button>
          </CollapsibleTrigger>
          <CardDescription>
            Course duration, physiologic-dose thresholds, morning-cortisol strategy, high-risk features and stress dosing
          </CardDescription>
        </CardHeader>
        <CollapsibleContent>
          <CardContent className="space-y-5">
            <div className="rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm leading-relaxed">
              <p className="flex items-start gap-2 font-semibold text-destructive">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                Suspected adrenal crisis: give parenteral glucocorticoid and fluid resuscitation immediately; test later.
              </p>
            </div>

            <section aria-labelledby="gc-physiologic-heading">
              <h3 id="gc-physiologic-heading" className="text-sm font-semibold">Physiologic daily equivalents</h3>
              <ul className="mt-2 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">
                {PHYSIOLOGIC_EQUIVALENTS.map((item) => <li key={item} className="rounded-md border border-border bg-muted/20 p-2">{item}</li>)}
              </ul>
            </section>

            <ol className="space-y-3">
              {PATHWAY.map((step) => (
                <li key={step.id} className={`rounded-lg border p-3 ${"critical" in step && step.critical ? "border-destructive/40 bg-destructive/5" : "border-border bg-muted/20"}`}>
                  <h3 className="text-sm font-semibold"><span className="mr-2 font-mono text-xs text-primary">{step.id}</span>{step.title}</h3>
                  {"detail" in step && step.detail && <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{step.detail}</p>}
                  {"branches" in step && step.branches && (
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted-foreground">
                      {step.branches.map((branch) => <li key={branch} className="border-l-2 border-primary/30 pl-3">{branch}</li>)}
                    </ul>
                  )}
                  {"next" in step && step.next && <p className="mt-2 text-xs font-medium leading-relaxed text-primary">{step.next}</p>}
                </li>
              ))}
            </ol>

            <section aria-labelledby="gc-sampling-heading" className="rounded-lg border border-border p-3">
              <h3 id="gc-sampling-heading" className="text-sm font-semibold">Morning-cortisol sampling and confounders</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-muted-foreground">
                {SAMPLING_RULES.map((rule) => <li key={rule}>{rule}</li>)}
              </ul>
            </section>

            <section aria-labelledby="gc-risk-heading" className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3">
              <h3 id="gc-risk-heading" className="text-sm font-semibold">High-risk awareness</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-muted-foreground">
                {HIGH_RISK.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>

            <section aria-labelledby="gc-stress-heading" className="rounded-lg border border-border p-3 text-xs leading-relaxed text-muted-foreground">
              <h3 id="gc-stress-heading" className="text-sm font-semibold text-foreground">Stress dosing and education</h3>
              <p className="mt-2">Applies to current/recent glucocorticoid use without biochemical exclusion of AI.</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Minor stress without instability or vomiting → oral glucocorticoids (R3.1A).</li>
                <li>Moderate/major stress, anesthesia, NPO, instability, vomiting or diarrhea → parenteral glucocorticoids (R3.1B).</li>
                <li>Patient education: sick-day rules — temporarily increase glucocorticoid during physiologic stress or surgery.</li>
                <li><strong>Do not use fludrocortisone for glucocorticoid-induced AI (R2.12).</strong></li>
              </ul>
            </section>

            <p className="border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
              Supraphysiologic adrenal-suppression risk by route (meta-analysis pooled estimates in the supplied source): nasal 4.2%, oral 48.7%, intra-articular 52.2%.
              Interpret these as source-reported estimates, not patient-specific probabilities.
            </p>

            <p className="text-xs leading-relaxed text-muted-foreground">
              Sources supplied: ESE/Endocrine Society 2024 guideline, JCEM 109(7):1657–1683; StatPearls NBK555940; Ornetti et al., RMD Open 2025;11(1):e005251 (editorial; secondary source).
              This is clinician reference and decision support, not an automatic taper or medication order; verify local assay cutoffs and endocrinology protocols.
            </p>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}
