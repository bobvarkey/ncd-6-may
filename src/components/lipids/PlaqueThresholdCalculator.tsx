import { useId } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { assessPlaqueMeasurements, EMPTY_PLAQUE_MEASUREMENTS, type PlaqueMeasurements } from "@/lib/plaque-thresholds";

const FIELDS: { key: keyof PlaqueMeasurements; label: string; note: string }[] = [
  { key: "imt", label: "IMT / diffuse wall thickness (mm)", note: "Measured intima–media thickness." },
  { key: "focalThickness", label: "Focal wall thickness (mm)", note: "Total thickness at the focal bulge, not protrusion alone." },
  { key: "encroachment", label: "Focal lumen encroachment (mm)", note: "Protrusion from the adjacent wall contour into the lumen." },
  { key: "adjacentWall", label: "Adjacent normal wall IMT (mm)", note: "Immediately adjacent reference wall; must be greater than zero." },
];

export default function PlaqueThresholdCalculator({ storageId }: { storageId: string }) {
  const uid = useId();
  const [measurements, setMeasurements] = useLocalStorage<PlaqueMeasurements>(`plaque-measurements:${storageId}`, EMPTY_PLAQUE_MEASUREMENTS);
  const result = assessPlaqueMeasurements(measurements);
  const checks = [
    { label: "Absolute thickness ≥ 1.5 mm", met: result.absolute },
    { label: "Focal encroachment ≥ 0.5 mm", met: result.protrusion },
    { label: "Relative thickening ≥ 50% (vs adjacent wall)", met: result.relative },
  ];
  const summary = {
    invalid: "Assessment paused — correct the invalid measurements.",
    met: "Plaque threshold met",
    "not-met": "No plaque threshold met in the entered measurements",
    incomplete: "Incomplete assessment — measurements are missing",
  }[result.status];

  return (
    <section aria-labelledby={`${uid}-heading`} className="space-y-4 border-y border-border py-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 id={`${uid}-heading`} className="font-semibold">Plaque measurement calculator</h4>
        <Button type="button" variant="outline" size="sm" onClick={() => setMeasurements(EMPTY_PLAQUE_MEASUREMENTS)}>
          <RotateCcw aria-hidden="true" /> Reset measurements
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map(({ key, label, note }) => (
          <div key={key} className="space-y-2 min-w-0">
            <Label htmlFor={`${uid}-${key}`} className="leading-normal">{label}</Label>
            <Input id={`${uid}-${key}`} type="text" inputMode="decimal" value={measurements[key]}
              aria-invalid={Boolean(result.errors[key])} aria-describedby={`${uid}-${key}-note`}
              onChange={event => setMeasurements(previous => ({ ...previous, [key]: event.target.value }))} />
            <p id={`${uid}-${key}-note`} className={result.errors[key] ? "text-xs text-destructive" : "text-xs text-muted-foreground"}>
              {result.errors[key] ?? note}
            </p>
          </div>
        ))}
      </div>
      <div role="status" aria-live="polite" aria-atomic="true" className="space-y-2">
        <p className={result.status === "met" ? "font-semibold text-primary" : "font-semibold"}>{summary}</p>
        <dl className="divide-y divide-border">
          {checks.map(check => (
            <div key={check.label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2">
              <dt>{check.label}</dt>
              <dd className="font-medium">{result.status === "invalid" ? "Not assessed" : check.met === null ? "Not assessed" : check.met ? "Met" : "Not met"}</dd>
            </div>
          ))}
        </dl>
        {result.status !== "invalid" && result.relativePercent !== null && (
          <p>Relative thickening: {result.relativePercent.toFixed(2)}% — (focal thickness ÷ adjacent IMT − 1) × 100. Threshold checks use unrounded measurements.</p>
        )}
        {result.status !== "invalid" && result.imtBand && (
          <p>IMT assessment: {result.imtBand === "baseline" ? "Below 0.8 mm — normal baseline range." : result.imtBand === "increased" ? "0.8 to <1.5 mm — increased wall thickness range." : "At least 1.5 mm — absolute plaque thickness threshold met."}
            {result.riskFlag && " IMT ≥ 1.0 mm flags elevated cardiovascular risk; this risk flag alone does not define plaque."}
          </p>
        )}
      </div>
      <p className="text-xs text-muted-foreground">Any one of the three criteria can meet the stated plaque definition. Missing measurements leave other criteria unassessed. This checks measured morphology, not stenosis or total plaque burden; a negative result does not exclude plaque elsewhere. Age- and sex-adjusted percentiles are not calculated. Interpret alongside the full ultrasound examination and clinical context.</p>
    </section>
  );
}