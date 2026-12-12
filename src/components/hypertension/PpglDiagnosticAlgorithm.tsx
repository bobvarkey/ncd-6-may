import { Syringe } from "lucide-react";
import { GlossaryTerm } from "@/components/GlossaryTerm";
import {
  PPGL_FOLD_CHANGE_BANDS,
  PPGL_IMAGING,
  PPGL_LIMITATIONS,
  PPGL_NAMING,
  PPGL_TEST_BRANCHES,
  PPGL_TEST_QUESTION,
  PPGL_TEST_TRIGGERS,
} from "@/lib/ppgl";

/**
 * PPGL diagnostic algorithm panel.
 * Naming and thresholds come from src/lib/ppgl.ts so every surface agrees.
 */
export default function PpglDiagnosticAlgorithm() {
  return (
    <div
      id="ppgl-diagnostic-algorithm"
      className="mt-4 rounded-lg border-2 border-primary/25 bg-primary/5 p-4"
    >
      <h4 className="mb-1 flex items-center gap-2 text-sm font-semibold">
        <Syringe className="h-4 w-4 text-primary" />
        <GlossaryTerm term="PPGL">PPGL</GlossaryTerm> Diagnostic Algorithm
      </h4>
      <p className="mb-3 text-xs text-muted-foreground">{PPGL_NAMING}.</p>

      {/* Step 1 — who to test */}
      <div className="mb-3">
        <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          1. When to test
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PPGL_TEST_TRIGGERS.map((trigger) => (
            <span
              key={trigger}
              className="rounded-md border border-border bg-background/70 px-2 py-1 text-[11px]"
            >
              {trigger}
            </span>
          ))}
        </div>
      </div>

      {/* Step 2 — which test */}
      <div className="mb-3">
        <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          2. Which test — {PPGL_TEST_QUESTION}
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {PPGL_TEST_BRANCHES.map((branch) => (
            <div
              key={branch.answer}
              className="rounded-md border border-border bg-background/70 p-2"
            >
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                  {branch.answer}
                </span>
                <strong className="text-[11px]">{branch.test}</strong>
              </div>
              <div className="mt-1 text-[11px] text-muted-foreground">{branch.note}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Step 3 — fold change interpretation */}
      <div className="mb-3">
        <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          3. Interpret as fold change above the upper limit of normal (ULN)
        </div>
        <div className="space-y-1.5">
          {PPGL_FOLD_CHANGE_BANDS.map((band) => (
            <div
              key={band.range}
              className={`rounded-md border p-2 text-[11px] ${band.tone}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <strong className="shrink-0">{band.range}</strong>
                <span className="font-medium">{band.outcome}</span>
              </div>
              <div className="mt-0.5 opacity-90">{band.action}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Step 4 — imaging */}
      <div className="mb-3">
        <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          4. Imaging
        </div>
        <div className="rounded-md border border-border bg-background/70 p-2 text-[11px]">
          <strong>{PPGL_IMAGING.anatomical}</strong>
          <div className="mt-1.5 text-muted-foreground">
            {PPGL_IMAGING.functionalTrigger} → functional imaging:
          </div>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {PPGL_IMAGING.functional.map((tracer) => (
              <span
                key={tracer}
                className="rounded border border-border bg-muted/40 px-1.5 py-0.5 text-[10px]"
              >
                {tracer}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Limitations */}
      <div className="rounded-md border border-border bg-muted/20 p-2">
        <div className="mb-1 text-[11px] font-semibold">Diagnostic limitations</div>
        <ul className="list-disc space-y-0.5 pl-4 text-[11px] text-muted-foreground">
          {PPGL_LIMITATIONS.map((limitation) => (
            <li key={limitation}>{limitation}</li>
          ))}
        </ul>
      </div>

      <p className="mt-2 text-[10px] text-muted-foreground">
        Algorithm reproduced from the supplied PPGL diagnostic algorithm figure.
      </p>
    </div>
  );
}
