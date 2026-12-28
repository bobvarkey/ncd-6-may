import { AlertTriangle } from "lucide-react";
import {
  HTN_EMERGENCY_ALGORITHM,
  evaluateSourceThresholds,
  medicationCatalog,
} from "@/lib/htn-emergency-algorithm";
import HypertensiveEmergencyAlgorithm from "@/pages/hypertension/HypertensiveEmergencyAlgorithm";
import { PAGE_COPY } from "@/pages/hypertension/htn-emergency-page-copy";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMemo, useState } from "react";

function parseMmHg(value: string): number | null {
  const n = Number(value.trim());
  return value.trim() !== "" && Number.isFinite(n) ? n : null;
}

// Re-export a tiny helper used by tests if the lib does not yet export humanizeNodeId.
function humanize(id: string) {
  const s = id.replace(/_/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function MedicationReferencePanel() {
  const catalog = useMemo(() => medicationCatalog(), []);
  return (
    <section data-testid="htn-medication-catalog" className="space-y-3">
      <h2 className="text-base font-semibold text-foreground">{PAGE_COPY.medicationReference}</h2>
      <p className="text-xs text-muted-foreground">Cited reference text from the source document. This is not a medication order.</p>
      <div className="space-y-3">
        {catalog.map((drug) => (
          <Card key={drug.key} className="border-border">
            <CardHeader className="py-3">
              <CardTitle className="text-sm text-foreground">{drug.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-0 text-xs text-foreground">
              {drug.contraindications.length > 0 && (
                <p><span className="font-medium">Contraindications in source: </span>{drug.contraindications.join("; ")}</p>
              )}
              {drug.cautions.length > 0 && (
                <p><span className="font-medium">Cautions in source: </span>{drug.cautions.join("; ")}</p>
              )}
              {(["oral", "iv", "other"] as const).map((group) => {
                const regs = drug.regimens.filter((r) => r.group === group);
                if (!regs.length) return null;
                const heading = group === "oral" ? "Oral regimens in source" : group === "iv" ? "Intravenous regimens in source" : "Other regimens in source";
                return (
                  <div key={group} className="space-y-1">
                    <p className="font-medium">{heading}</p>
                    {regs.map((r) => (
                      <pre key={r.pointer} className="whitespace-pre-wrap break-words rounded-md border border-border bg-muted/40 p-2 font-sans">
                        {r.reference}
                      </pre>
                    ))}
                  </div>
                );
              })}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function BpAtAssessment() {
  const [sbp, setSbp] = useState("");
  const [dbp, setDbp] = useState("");
  const sbpN = parseMmHg(sbp);
  const dbpN = parseMmHg(dbp);
  const entered = sbpN !== null || dbpN !== null;
  const results = entered ? evaluateSourceThresholds(sbpN, dbpN) : [];

  return (
    <section data-testid="htn-bp-at-assessment" className="space-y-3">
      <h2 className="text-base font-semibold text-foreground">{PAGE_COPY.bpAtAssessment}</h2>
      <div className="grid grid-cols-2 gap-2">
        <label className="text-xs text-muted-foreground">
          {PAGE_COPY.systolic}
          <input
            inputMode="numeric"
            value={sbp}
            onChange={(e) => setSbp(e.target.value)}
            className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1 text-sm text-foreground"
            aria-label={PAGE_COPY.systolic}
          />
        </label>
        <label className="text-xs text-muted-foreground">
          {PAGE_COPY.diastolic}
          <input
            inputMode="numeric"
            value={dbp}
            onChange={(e) => setDbp(e.target.value)}
            className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1 text-sm text-foreground"
            aria-label={PAGE_COPY.diastolic}
          />
        </label>
      </div>
      <p className="text-xs text-muted-foreground">{PAGE_COPY.bpHint}</p>
      {entered && (
        <ul className="space-y-1 text-xs text-foreground" data-testid="htn-threshold-results">
          {results.map(({ threshold, applies }) => (
            <li key={threshold.id}>
              <span className="font-medium">{humanize(threshold.nodeId)}: </span>
              {threshold.text}
              {applies === true ? " — entered BP meets this source threshold." : applies === false ? " — entered BP does not meet this source threshold." : " — enter the remaining BP value to evaluate this source threshold."}
            </li>
          ))}
        </ul>
      )}
      <p className="text-xs text-muted-foreground">{PAGE_COPY.bpAlone}</p>
    </section>
  );
}

export default function HypertensiveEmergencyPage() {
  const intended = HTN_EMERGENCY_ALGORITHM.intended_use;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 space-y-5" data-testid="htn-emergency-page">
      <header className="space-y-2">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground">{PAGE_COPY.eyebrow}</p>
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-1 h-6 w-6 shrink-0 text-destructive" />
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-foreground">{PAGE_COPY.title}</h1>
            <p className="text-sm text-muted-foreground">{PAGE_COPY.subtitle}</p>
          </div>
        </div>
      </header>

      <Alert variant="destructive" data-testid="htn-emergency-disclaimer">
        <AlertDescription>{intended}</AlertDescription>
      </Alert>
      <Alert className="border-border">
        <AlertDescription>{PAGE_COPY.callout}</AlertDescription>
      </Alert>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="min-w-0 space-y-4">
          <h2 className="text-base font-semibold text-foreground">{PAGE_COPY.pathway}</h2>
          <HypertensiveEmergencyAlgorithm
            hideHeading
            hideDisclaimer
            hideObstetricBpFields
            restartLabel="Start again"
          />
        </div>
        <div className="min-w-0 space-y-6">
          <MedicationReferencePanel />
          <BpAtAssessment />
        </div>
      </div>

      <section className="space-y-1">
        <h2 className="text-base font-semibold text-foreground">{PAGE_COPY.pathwayNotes}</h2>
        <p className="text-sm text-foreground">{PAGE_COPY.pathwayNotesBody}</p>
      </section>
      <section className="space-y-1">
        <h2 className="text-base font-semibold text-foreground">{PAGE_COPY.clinicalSources}</h2>
        <p className="text-sm text-foreground">
          <span className="mr-2">1.</span>
          {PAGE_COPY.clinicalSourcesBody}
        </p>
      </section>
    </div>
  );
}
