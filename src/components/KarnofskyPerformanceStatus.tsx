import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Activity, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Owner source table, verbatim. The scale runs 100 → 20 in the supplied data;
 * no extra states are added.
 */
const KPS_STATES = [
  { score: 100, state_of_health: "Healthy, no symptoms or signs of disease" },
  { score: 90, state_of_health: "Capable of normal activity, few symptoms or signs of disease" },
  { score: 80, state_of_health: "Normal activity with some difficulty, some symptoms or signs" },
  { score: 70, state_of_health: "Caring for self, not capable of normal activity or work" },
  { score: 60, state_of_health: "Requiring some help, can take care of most personal requirements" },
  { score: 50, state_of_health: "Requires help often, requires frequent medical care" },
  { score: 40, state_of_health: "Disabled, requires special care and help" },
  { score: 30, state_of_health: "Severely disabled, hospital admission indicated but no risk of death" },
  { score: 20, state_of_health: "Very ill, urgently requiring admission, requires supportive measures or treatment" },
] as const;

/** Treatment & trial eligibility note, verbatim from the owner source. */
const TREATMENT_AND_TRIAL_ELIGIBILITY = {
  title: "Treatment & Trial Eligibility",
  description:
    "Helps assess whether a patient can tolerate intensive treatments such as chemotherapy or meets the baseline functional threshold for a clinical trial. A KPS of 70 or higher is a common trial threshold, and eligibility criteria vary by protocol.",
};

/** Common functional threshold used for intensive treatment and trial entry. */
const TRIAL_THRESHOLD = 70;

function bandTone(score: number): string {
  if (score >= 70) return "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30";
  if (score >= 50) return "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30";
  return "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30";
}

export function KarnofskyPerformanceStatus() {
  const [selectedScore, setSelectedScore] = useState<number | null>(null);

  const select = (score: number) => {
    setSelectedScore((current) => (current === score ? null : score));
  };

  return (
    <Card id="karnofsky-performance-status" className="border-border/60">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Activity className="h-5 w-5 text-primary" aria-hidden />
          Karnofsky Performance Status (KPS)
          <Badge variant="outline" className="text-xs font-normal">
            100–20 scale
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <p className="text-sm text-muted-foreground">
          Rate the patient's current functional state. Pick the row that matches; the selected score is shown below the
          table.
        </p>

        <div className="space-y-3">
          {KPS_STATES.map((entry) => {
            const selected = selectedScore === entry.score;
            return (
              <button
                key={entry.score}
                type="button"
                aria-label={`KPS ${entry.score}: ${entry.state_of_health}`}
                aria-pressed={selected}
                onClick={() => select(entry.score)}
                className={cn(
                  "w-full rounded-lg border bg-card p-4 text-left transition-all hover:shadow-sm",
                  selected ? "border-primary bg-primary/5 ring-1 ring-primary/30" : "border-border hover:bg-muted/30",
                )}
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-bold",
                      bandTone(entry.score),
                    )}
                  >
                    {entry.score}
                  </span>
                  <p className="min-w-0 flex-1 text-sm text-foreground">{entry.state_of_health}</p>
                  {selected ? <Badge className="shrink-0 text-xs">Selected</Badge> : null}
                </div>
              </button>
            );
          })}
        </div>

        {selectedScore !== null && (
          <div className={cn("rounded-lg border p-4", bandTone(selectedScore))}>
            <p className="text-sm font-semibold">Selected: KPS {selectedScore}</p>
            <p className="text-xs mt-1 opacity-90">
              {selectedScore >= TRIAL_THRESHOLD
                ? "At or above the common KPS ≥ 70 threshold used for intensive treatment and trial entry."
                : "Below the common KPS ≥ 70 threshold — confirm the protocol's own functional requirement."}
            </p>
          </div>
        )}

        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setSelectedScore(null)}
            disabled={selectedScore === null}
          >
            <RotateCcw className="h-4 w-4 mr-1" /> Clear KPS
          </Button>
        </div>

        <div className="rounded-lg border border-border bg-muted/20 p-3 space-y-1.5 select-text">
          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            {TREATMENT_AND_TRIAL_ELIGIBILITY.title}
            <Badge variant="outline" className="text-[11px] font-normal">
              KPS ≥ {TRIAL_THRESHOLD} common threshold
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{TREATMENT_AND_TRIAL_ELIGIBILITY.description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
