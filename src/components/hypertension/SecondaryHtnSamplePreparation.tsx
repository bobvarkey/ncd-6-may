import { ARR_MEDICATION_STRATEGIES, ARR_PATIENT_PREPARATION, ARR_SUBSTITUTE_DOSES, METANEPHRINE_PATIENT_PREPARATION } from "@/lib/secondary-htn-sampling";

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
      <section aria-labelledby="arr-medication-guidance-heading" className="space-y-3 rounded-md border border-border p-3">
        <h4 id="arr-medication-guidance-heading" className="text-sm font-semibold text-primary">ARR testing — medication strategies and substitute doses</h4>
        <p className="text-sm text-muted-foreground">The 2025 Endocrine Society guideline supports three screening strategies, chosen according to safety, feasibility and clinical suspicion.</p>
        <div className="grid gap-3 lg:grid-cols-3">
          {ARR_MEDICATION_STRATEGIES.map(strategy => (
            <div key={strategy.name} className="space-y-2 rounded-md border border-border bg-muted/20 p-3">
              <h5 className="text-sm font-semibold text-foreground">{strategy.name}</h5>
              <p className="text-sm text-muted-foreground">{strategy.detail}</p>
            </div>
          ))}
        </div>
        <div className="space-y-2 rounded-md border border-border bg-muted/20 p-3 text-sm">
          <p><strong>Possible false-positive ARR:</strong> beta-blockers and central α₂ agonists (e.g. clonidine, methyldopa) suppress renin.</p>
          <p><strong>Possible false-negative ARR:</strong> ACE inhibitors, ARBs, diuretics and mineralocorticoid receptor antagonists (MRAs) can raise renin and lower the ARR.</p>
        </div>
        <h5 className="text-sm font-semibold text-foreground">Low-interference substitutes — adult oral starting doses</h5>
        <p className="text-sm text-muted-foreground">These are alternative options, not a mandatory combination. Doses below are published substitution examples, not patient-specific prescriptions or maximum doses.</p>
        <dl className="grid gap-3 md:grid-cols-2">
          {ARR_SUBSTITUTE_DOSES.map(drug => (
            <div key={drug.name} className="space-y-2 rounded-md border border-border bg-muted/20 p-3">
              <dt className="text-sm font-semibold text-foreground">{drug.name}</dt>
              <dd className="text-sm font-medium text-primary">{drug.dose}</dd>
              <dd className="text-sm text-muted-foreground">{drug.note}</dd>
            </div>
          ))}
        </dl>
        <aside className="rounded-md border border-border bg-primary/5 p-3 text-sm text-muted-foreground">
          <strong className="text-foreground">Safety:</strong> medication changes require clinician supervision and blood-pressure monitoring. Never abruptly stop beta-blockers or clonidine. Select and titrate substitutes for the individual’s comorbidities, kidney/liver function and local product information. Verapamil may be unsuitable in heart failure or conduction disease; check contraindications and interactions before use.
        </aside>
        <div className="space-y-1 text-xs text-muted-foreground">
          <p>Sources: <a href="https://www.endocrine.org/-/media/endocrine/files/cpg/primary-aldosteronism-guideline-documents/table-5.pdf" target="_blank" rel="noopener noreferrer" className="text-primary underline">2025 Endocrine Society guideline — Table 5 (strategies)</a>; <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8542481/" target="_blank" rel="noopener noreferrer" className="text-primary underline">Australian Prescriber 2021 — Table 3 (starting-dose examples)</a>; <a href="https://www.medicines.org.uk/emc/product/11474/smpc" target="_blank" rel="noopener noreferrer" className="text-primary underline">Verapamil SR product information (safety)</a>.</p>
          <p>Last source review: 1 January 2027. The starting doses are from a separate reference, not specified by the 2025 guideline.</p>
          <p>Moxonidine dose timing and safety: <a href="https://www.medicines.org.uk/emc/product/1170/smpc" target="_blank" rel="noopener noreferrer" className="text-primary underline">Physiotens 200 micrograms — product information</a>. Availability and approved dosing vary by country.</p>
        </div>
      </section>
    </section>
  );
}