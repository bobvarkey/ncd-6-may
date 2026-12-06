import { HeartPulse } from "lucide-react";
import ZoomableImage from "@/components/ZoomableImage";
import betaBlockerComparison from "@/assets/beta-blocker-hfref-comparison.jpg";

const AGENTS = [
  {
    name: "Carvedilol",
    properties: "Non-selective β-blocker (β₁ + β₂) with additional α₁ blockade (vasodilating).",
    notes: "Evidence-based in HFrEF; may lower blood pressure more due to α₁ blockade.",
  },
  {
    name: "Bisoprolol",
    properties: "β₁-selective (cardioselective).",
    notes: "Evidence-based in HFrEF; less effect on blood pressure than carvedilol.",
  },
  {
    name: "Metoprolol succinate (ER)",
    properties: "β₁-selective (cardioselective), extended-release formulation (once daily).",
    notes: "Evidence-based in HFrEF. Distinguish from metoprolol tartrate (immediate-release), which is not the agent studied for HFrEF outcome benefit.",
  },
];

const PEARLS = [
  "Beta-blockers are one of the four foundational medication classes for HFrEF (with ACEi/ARB/ARNI, an MRA and an SGLT2 inhibitor).",
  "Do not delay initiation until symptoms worsen; start once the patient is clinically stabilized and euvolaemic.",
  "Titrate toward the trial target dose or the maximally tolerated dose.",
  "Monitor for fluid retention (may initially worsen in some patients) and bradycardia, and adjust diuretics and other rate-slowing drugs as needed.",
  "Not all beta-blockers are interchangeable; use bisoprolol, carvedilol or metoprolol succinate for HFrEF.",
];

export default function BetaBlockerHfrefComparison() {
  return (
    <section id="beta-blocker-hfref-comparison" aria-labelledby="beta-blocker-hfref-heading" className="space-y-4 rounded-xl border border-border bg-card p-4">
      <div className="flex items-start gap-3">
        <span className="rounded-lg bg-primary/10 p-2 text-primary"><HeartPulse className="h-5 w-5" aria-hidden="true" /></span>
        <div>
          <h2 id="beta-blocker-hfref-heading" className="text-lg font-semibold">Beta-blockers in HFrEF — practical comparison and clinical pearls</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Hypertension medication reference: agent properties, blood-pressure considerations and HFrEF use.
          </p>
        </div>
      </div>

      <ZoomableImage
        src={betaBlockerComparison}
        alt="Practical comparison of carvedilol, bisoprolol and metoprolol succinate extended release, followed by clinical pearls for beta-blocker use in HFrEF"
        caption="Supplied beta-blocker comparison and HFrEF clinical-pearls figure. Tap to enlarge."
        className="w-full rounded-lg border border-border object-contain"
        wrapperClassName="mx-auto max-w-4xl"
      />

      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">Practical comparison of key agents</h3>
        <div className="mt-3 space-y-3 md:hidden">
          {AGENTS.map((agent) => (
            <article key={agent.name} className="rounded-lg border border-border p-3">
              <h4 className="font-semibold text-foreground">{agent.name}</h4>
              <p className="mt-2 text-sm text-muted-foreground"><strong className="text-foreground">Receptor and key properties:</strong> {agent.properties}</p>
              <p className="mt-2 text-sm text-muted-foreground"><strong className="text-foreground">Practical clinical notes:</strong> {agent.notes}</p>
            </article>
          ))}
        </div>
        <div className="mt-3 hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="p-2 font-semibold">Agent</th>
                <th className="p-2 font-semibold">Receptor and key properties</th>
                <th className="p-2 font-semibold">Practical clinical notes</th>
              </tr>
            </thead>
            <tbody>
              {AGENTS.map((agent) => (
                <tr key={agent.name} className="border-b border-border/60 last:border-0">
                  <th scope="row" className="p-2 text-left font-semibold">{agent.name}</th>
                  <td className="p-2 text-muted-foreground">{agent.properties}</td>
                  <td className="p-2 text-muted-foreground">{agent.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
        <h3 className="text-sm font-semibold text-foreground">Clinical pearls</h3>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
          {PEARLS.map((pearl) => <li key={pearl}>{pearl}</li>)}
        </ul>
      </div>

      <p className="border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
        The HFrEF guidance above applies to heart failure with reduced ejection fraction, not to uncomplicated hypertension alone.
        Use the specific evidence-based agent and formulation, and verify dosing and contraindications against the local protocol.
      </p>
    </section>
  );
}
