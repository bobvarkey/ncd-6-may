import { AlertTriangle, ChevronDown, FlaskConical } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const STEPS = [
  {
    id: "N1",
    title: "Suspected adrenal crisis?",
    details: ["Assess for hypotension, vomiting or shock."],
    branches: [
      "Yes → Give empiric glucocorticoid NOW. Do not wait for testing. Test after stabilization.",
      "No → Continue to early-morning cortisol (N2).",
    ],
    critical: true,
  },
  {
    id: "N2",
    title: "Early-morning cortisol available?",
    branches: ["Not done → Obtain it as a practical first step → N3.", "Done → Interpret the result (N3)."],
  },
  {
    id: "N3",
    title: "Early-morning cortisol result",
    branches: [
      "Indeterminate (~5–10 µg/dL) and suspicion high → Cosyntropin test (N4).",
      "Clearly low → Suggests adrenal insufficiency → Classify (N9).",
      "Clearly adequate and suspicion low → AI unlikely; stop.",
    ],
  },
  {
    id: "N4",
    title: "Pre-test checks",
    details: [
      "For stable elective testing, hold glucocorticoids for ≥24 h if on steroids (longer for long-acting agents); hold spironolactone on the test day. Follow local endocrinology guidance and do not stop replacement abruptly.",
      "Estrogen-containing drugs → Stop 4–6 weeks before testing, or measure corticosteroid-binding globulin (CBG).",
      "CBG/albumin confounders (pregnancy, cirrhosis, nephrotic syndrome, malnutrition or critical illness) → Consider free cortisol and endocrinology input.",
      "Ensure anaphylaxis treatment is available. Document drug history and timing.",
    ],
    next: "Proceed to the procedure (N5).",
  },
  {
    id: "N5",
    title: "Procedure",
    details: [
      "Draw baseline cortisol (± ACTH, DHEAS, aldosterone and renin).",
      "Administer cosyntropin 250 µg IV/IM. Use immediately; discard if cloudy.",
      "Measure cortisol at exactly 30 min and 60 min.",
      "Monitor for hypersensitivity.",
    ],
    next: "Identify the assay (N6).",
  },
  {
    id: "N6",
    title: "Which assay?",
    branches: [
      "Immunoassay → Cutoff 18 µg/dL (500 nmol/L), or the laboratory-specific cutoff.",
      "LC-MS/MS → Cutoffs ~412 nmol/L at 30 min and ~485 nmol/L at 60 min.",
    ],
    next: "Interpret the peak cortisol (N7).",
  },
  {
    id: "N7",
    title: "Peak cortisol meets the cutoff?",
    details: ["Peak = highest of baseline, 30-min and 60-min cortisol values. Compare with the assay- and time-specific cutoff."],
    branches: ["Yes → Normal response → N8.", "No → Critical finding: suggests adrenal insufficiency → N9."],
    critical: true,
  },
  {
    id: "N8",
    title: "Normal result: is suspicion for secondary AI still high?",
    branches: [
      "No → AI excluded.",
      "Yes → The test may be falsely normal (sensitivity ~64%; recent-onset or mild ACTH deficiency). Consider insulin tolerance, overnight metyrapone or glucagon stimulation testing with specialist input.",
    ],
  },
  {
    id: "N9",
    title: "Classify the abnormal result",
    branches: [
      "ACTH >2× ULN, low DHEAS/aldosterone and high renin → PRIMARY adrenal insufficiency.",
      "ACTH low/low-normal, low DHEAS and preserved aldosterone → On supraphysiologic steroids: GLUCOCORTICOID-INDUCED AI; otherwise: SECONDARY/TERTIARY AI (pituitary disease, opioids, etc.).",
      "Report baseline, 30-min and 60-min values with units, peak, assay, cutoffs and interpretation.",
    ],
  },
] as const;

export default function ActhStimulationTest() {
  return (
    <Collapsible>
      <Card id="acth-stimulation-test" className="scroll-mt-24 border-primary/30">
        <CardHeader className="py-3">
          <CollapsibleTrigger asChild>
            <button
              type="button"
              className="flex w-full cursor-pointer items-center justify-between gap-3 text-left transition-colors hover:text-primary"
            >
              <span className="flex items-center gap-2">
                <FlaskConical className="h-4 w-4 text-primary" />
                <span className="text-base font-semibold">ACTH stimulation test (cosyntropin)</span>
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
            </button>
          </CollapsibleTrigger>
          <CardDescription>
            Addison disease and adrenal insufficiency: crisis screen, 250 µg procedure, assay cutoffs and classification
          </CardDescription>
        </CardHeader>
        <CollapsibleContent>
          <CardContent className="space-y-4">
            <div className="rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm leading-relaxed">
              <p className="flex items-start gap-2 font-semibold text-destructive">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                Suspected adrenal crisis (hypotension, vomiting or shock): give empiric glucocorticoid immediately. Do not wait for testing.
              </p>
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              Start with suspected adrenal insufficiency (AI) or long-term steroid use. Follow the N1–N9 branches using clinician-confirmed findings.
              This reference does not generate treatment or medication orders; use the local assay and endocrinology protocol.
            </p>

            <ol className="space-y-3">
              {STEPS.map((step) => (
                <li
                  key={step.id}
                  className={`rounded-lg border p-3 ${"critical" in step && step.critical ? "border-amber-500/40 bg-amber-500/5" : "border-border bg-muted/20"}`}
                >
                  <h3 className="text-sm font-semibold text-foreground">
                    <span className="mr-2 font-mono text-xs text-primary">{step.id}</span>
                    {step.title}
                  </h3>
                  {"details" in step && step.details && (
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-muted-foreground">
                      {step.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  )}
                  {"branches" in step && step.branches && (
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted-foreground">
                      {step.branches.map((branch) => (
                        <li key={branch} className="border-l-2 border-primary/30 pl-3">{branch}</li>
                      ))}
                    </ul>
                  )}
                  {"next" in step && step.next && <p className="mt-2 text-xs font-medium text-primary">→ {step.next}</p>}
                </li>
              ))}
            </ol>

            <p className="border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
              The indeterminate morning-cortisol band in this pathway (~5–10 µg/dL with high suspicion) is distinct from the taper-screening bands above.
              Morning cortisol thresholds and cosyntropin cutoffs are assay- and context-dependent; verify the current laboratory reference and specialist protocol.
            </p>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}
