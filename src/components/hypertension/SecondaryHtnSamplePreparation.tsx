import { ARR_PATIENT_PREPARATION, METANEPHRINE_PATIENT_PREPARATION } from "@/lib/secondary-htn-sampling";

export default function SecondaryHtnSamplePreparation() {
  return (
    <section aria-label="ARR and metanephrine sample collection" className="min-w-0 space-y-3 rounded-lg border border-border bg-card p-3 sm:p-4">
      <h3 className="text-base font-semibold text-foreground">ARR and metanephrine sample collection</h3>
      <div className="grid gap-3 md:grid-cols-2">
        {[
          { name: "Plasma free fractionated metanephrines", instructions: METANEPHRINE_PATIENT_PREPARATION },
          { name: "Aldosterone–renin ratio (ARR)", instructions: ARR_PATIENT_PREPARATION },
        ].map(({ name, instructions }) => (
          <div key={name} className="space-y-2 rounded-md border border-border bg-muted/20 p-3">
            <h4 className="text-sm font-semibold text-primary">{name}</h4>
            <p className="text-xs font-medium text-foreground">Patient preparation</p>
            <ul className="list-disc space-y-2 pl-4 text-sm text-muted-foreground">
              {instructions.map(instruction => <li key={instruction}>{instruction}</li>)}
            </ul>
            {name === "Plasma free fractionated metanephrines" && (
              <a href="https://www.mayocliniclabs.com/" target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-primary underline">mayocliniclabs.com (supplied reference)</a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}