import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import doc from "@/data/chronic-physical-inactivity.json";

export const CHRONIC_PHYSICAL_INACTIVITY_ID = "chronic-physical-inactivity";

type Duration = {
  value?: number;
  minimum?: number;
  maximum?: number;
  unit: string;
};

type OperatorValue = {
  operator?: string;
  value?: number;
  unit?: string;
  role?: string;
  approximate_value?: number;
  baseline?: number;
  reduced?: number;
};

type FindingObject = {
  outcome: string;
  direction: string;
  approximate_relative_change_percent?: number;
  relative_change_percent?: number;
  condition?: string;
};

type TimeCourseEntry = {
  duration: Duration;
  exposure: string;
  steps_per_day?: OperatorValue;
  population?: string[];
  findings: Array<string | FindingObject>;
  recovery?: {
    population: string;
    days_after_return_to_usual_activity: number;
    observation: string;
  };
};

function keyLabel(key: string): string {
  return key.replace(/_/g, " ");
}

function formatDuration(duration: Duration): string {
  if (typeof duration.value === "number") return `${duration.value} ${duration.unit}`;
  if (typeof duration.minimum === "number" && typeof duration.maximum === "number") {
    return `${duration.minimum}–${duration.maximum} ${duration.unit}`;
  }
  return duration.unit;
}

function formatOperatorValue(marker: OperatorValue): string {
  const parts: string[] = [];
  if (marker.operator) parts.push(marker.operator);
  if (typeof marker.value === "number") parts.push(String(marker.value));
  if (marker.unit) parts.push(marker.unit);
  if (typeof marker.approximate_value === "number") parts.push(`approximate value ${marker.approximate_value}`);
  if (typeof marker.baseline === "number") parts.push(`baseline ${marker.baseline}`);
  if (typeof marker.reduced === "number") parts.push(`reduced ${marker.reduced}`);
  return parts.join(" ");
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-5 space-y-0.5">
      {items.map((item) => (
        <li key={item} className="break-words">
          {item}
        </li>
      ))}
    </ul>
  );
}

function FindingCell({ findings }: { findings: TimeCourseEntry["findings"] }) {
  return (
    <ul className="list-disc pl-4 space-y-1">
      {findings.map((finding, index) => {
        if (typeof finding === "string") {
          return (
            <li key={finding} className="break-words">
              {finding}
            </li>
          );
        }
        return (
          <li key={`${finding.outcome}-${index}`} className="break-words">
            <span>{finding.outcome}</span>
            <span>{`: ${finding.direction}`}</span>
            {typeof finding.approximate_relative_change_percent === "number" && (
              <span>{`; ${keyLabel("approximate_relative_change_percent")} ${finding.approximate_relative_change_percent}`}</span>
            )}
            {typeof finding.relative_change_percent === "number" && (
              <span>{`; ${keyLabel("relative_change_percent")} ${finding.relative_change_percent}`}</span>
            )}
            {finding.condition && <span>{`; ${finding.condition}`}</span>}
          </li>
        );
      })}
    </ul>
  );
}

function RecoveryCell({ recovery }: { recovery: TimeCourseEntry["recovery"] }) {
  if (!recovery) return null;
  return (
    <div className="space-y-1">
      <p className="break-words">{recovery.population}</p>
      <p className="break-words">
        {keyLabel("days_after_return_to_usual_activity")}: {recovery.days_after_return_to_usual_activity}
      </p>
      <p className="break-words">{recovery.observation}</p>
    </div>
  );
}

export function ChronicPhysicalInactivityReference() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash !== CHRONIC_PHYSICAL_INACTIVITY_ID) return;
    setOpen(true);
    const timer = window.setTimeout(() => {
      document.getElementById(CHRONIC_PHYSICAL_INACTIVITY_ID)?.scrollIntoView({ block: "start" });
    }, 50);
    return () => window.clearTimeout(timer);
  }, []);

  const definitions = doc.definitions;
  const inactivity = definitions.physical_inactivity;
  const sedentary = definitions.sedentary_behavior;
  const assessment = doc.proposed_clinical_assessment;
  const exposure = assessment.persistent_exposure;
  const fitness = assessment.physical_fitness;
  const classification = assessment.classification;
  const mechanisms = doc.biological_mechanisms;
  const determinants = doc.determinants;

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <Card
        id={CHRONIC_PHYSICAL_INACTIVITY_ID}
        data-testid="chronic-physical-inactivity"
        className="scroll-mt-28 border-border/60"
      >
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer py-4 hover:bg-muted/40 transition-colors">
            <div className="flex items-center justify-between gap-3">
              <CardTitle className="text-lg break-words">{doc.title}</CardTitle>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
              />
            </div>
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="space-y-6 pt-0 text-sm">
            <p className="text-xs text-muted-foreground">
              <strong className="text-foreground">source:</strong> {doc.source}
            </p>

            <section className="space-y-3">
              <h3 className="font-semibold">{keyLabel("definitions")}</h3>
              <div className="space-y-2">
                <h4 className="font-medium">{keyLabel("physical_inactivity")}</h4>
                <p className="break-words">{inactivity.description}</p>
                <p className="break-words">
                  {keyLabel("weekly_aerobic_activity_minimum_minutes")}:{" "}
                  {keyLabel("moderate_intensity")} {inactivity.weekly_aerobic_activity_minimum_minutes.moderate_intensity};{" "}
                  {keyLabel("vigorous_intensity")} {inactivity.weekly_aerobic_activity_minimum_minutes.vigorous_intensity}
                </p>
                <p className="break-words">{inactivity.threshold_logic}</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">{keyLabel("sedentary_behavior")}</h4>
                <p className="break-words">{sedentary.description}</p>
                <p className="break-words">
                  {keyLabel("energy_expenditure_met")}: {formatOperatorValue(sedentary.energy_expenditure_met)}
                </p>
                <p className="font-medium">{keyLabel("postures")}</p>
                <BulletList items={sedentary.postures} />
                <p className="break-words">{sedentary.coexistence}</p>
                <p className="break-words">{sedentary.health_relevance}</p>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="font-semibold">{keyLabel("proposed_clinical_assessment")}</h3>
              <p className="break-words">{assessment.scope}</p>
              <div className="space-y-2">
                <h4 className="font-medium">{keyLabel("persistent_exposure")}</h4>
                <p className="break-words">{exposure.documentation}</p>
                <p className="font-medium">{keyLabel("objective_monitoring")}</p>
                <BulletList items={exposure.objective_monitoring} />
                <p className="break-words">
                  {keyLabel("proposed_step_count_marker")}: {formatOperatorValue(exposure.proposed_step_count_marker)}
                  {exposure.proposed_step_count_marker.role ? `; ${keyLabel("role")}: ${exposure.proposed_step_count_marker.role}` : ""}
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">{keyLabel("physical_fitness")}</h4>
                <p className="break-words">
                  {keyLabel("proposed_primary_marker")}: {fitness.proposed_primary_marker.measure}{" "}
                  {fitness.proposed_primary_marker.operator} {fitness.proposed_primary_marker.value}{" "}
                  {fitness.proposed_primary_marker.unit}
                </p>
                <p className="break-words">
                  {keyLabel("reference_population")}: {fitness.proposed_primary_marker.reference_population}
                </p>
                <p className="font-medium">{keyLabel("complementary_findings")}</p>
                <BulletList items={fitness.complementary_findings} />
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">{keyLabel("classification")}</h4>
                <p className="break-words">
                  {keyLabel("status")}: {classification.status}
                </p>
                <p className="font-medium">{keyLabel("suggested_labels")}</p>
                <BulletList items={classification.suggested_labels} />
                <p className="break-words">{classification.rationale}</p>
                <p className="font-medium">{keyLabel("ethical_considerations")}</p>
                <BulletList items={classification.ethical_considerations} />
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="font-semibold">{keyLabel("reported_prevalence")}</h3>
              <ul className="space-y-2">
                {doc.reported_prevalence.map((row) => (
                  <li key={row.population} className="rounded-lg border border-border/60 p-3 space-y-1">
                    <p className="break-words">
                      <span className="font-medium">{keyLabel("population")}:</span> {row.population}
                    </p>
                    <p className="break-words">
                      <span className="font-medium">{keyLabel("measure")}:</span> {row.measure}
                    </p>
                    {"approximate_percent" in row && typeof row.approximate_percent === "number" && (
                      <p className="break-words">
                        <span className="font-medium">{keyLabel("approximate_percent")}:</span> {row.approximate_percent}
                      </p>
                    )}
                    {"approximate_percent_range" in row && row.approximate_percent_range && (
                      <p className="break-words">
                        <span className="font-medium">{keyLabel("approximate_percent_range")}:</span>{" "}
                        {row.approximate_percent_range.minimum}–{row.approximate_percent_range.maximum}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="font-semibold">{keyLabel("biological_mechanisms")}</h3>
              <div className="space-y-2">
                <h4 className="font-medium">{keyLabel("skeletal_muscle_roles")}</h4>
                <BulletList items={mechanisms.skeletal_muscle_roles} />
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">{keyLabel("effects_of_reduced_contractile_activity")}</h4>
                <BulletList items={mechanisms.effects_of_reduced_contractile_activity} />
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">{keyLabel("features_shared_with_obesity")}</h4>
                <p className="font-medium">{keyLabel("low_grade_systemic_inflammation")}</p>
                <BulletList items={mechanisms.features_shared_with_obesity.low_grade_systemic_inflammation} />
                <p className="font-medium">{keyLabel("other_features")}</p>
                <BulletList items={mechanisms.features_shared_with_obesity.other_features} />
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">{keyLabel("mitochondrial_dysfunction")}</h4>
                <p className="font-medium">{keyLabel("changes")}</p>
                <BulletList items={mechanisms.mitochondrial_dysfunction.changes} />
                <p className="font-medium">{keyLabel("consequences_described")}</p>
                <BulletList items={mechanisms.mitochondrial_dysfunction.consequences_described} />
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="font-semibold">{keyLabel("reported_experimental_time_course")}</h3>
              <div className="hidden overflow-x-auto rounded-lg border border-border/60 md:block">
                <table className="w-full text-left text-xs">
                  <thead className="bg-muted/40">
                    <tr>
                      <th className="p-2 font-semibold">{keyLabel("duration")}</th>
                      <th className="p-2 font-semibold">{keyLabel("exposure")}</th>
                      <th className="p-2 font-semibold">{keyLabel("steps_per_day")}</th>
                      <th className="p-2 font-semibold">{keyLabel("population")}</th>
                      <th className="p-2 font-semibold">{keyLabel("findings")}</th>
                      <th className="p-2 font-semibold">{keyLabel("recovery")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doc.reported_experimental_time_course.map((entry, index) => (
                      <tr key={index} className="border-t border-border/60 align-top">
                        <td className="p-2 break-words">{formatDuration(entry.duration)}</td>
                        <td className="p-2 break-words">{entry.exposure}</td>
                        <td className="p-2 break-words">
                          {entry.steps_per_day ? formatOperatorValue(entry.steps_per_day) : ""}
                        </td>
                        <td className="p-2 break-words">
                          {entry.population ? entry.population.join(", ") : ""}
                        </td>
                        <td className="p-2">
                          <FindingCell findings={entry.findings} />
                        </td>
                        <td className="p-2 break-words">
                          <RecoveryCell recovery={entry.recovery} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="space-y-3 md:hidden">
                {doc.reported_experimental_time_course.map((entry, index) => (
                  <div key={index} className="rounded-lg border border-border/60 p-3 text-xs space-y-1.5">
                    <p className="break-words">
                      <span className="font-semibold">{keyLabel("duration")}:</span> {formatDuration(entry.duration)}
                    </p>
                    <p className="break-words">
                      <span className="font-semibold">{keyLabel("exposure")}:</span> {entry.exposure}
                    </p>
                    {entry.steps_per_day && (
                      <p className="break-words">
                        <span className="font-semibold">{keyLabel("steps_per_day")}:</span>{" "}
                        {formatOperatorValue(entry.steps_per_day)}
                      </p>
                    )}
                    {entry.population && (
                      <p className="break-words">
                        <span className="font-semibold">{keyLabel("population")}:</span>{" "}
                        {entry.population.join(", ")}
                      </p>
                    )}
                    <div>
                      <p className="font-semibold">{keyLabel("findings")}</p>
                      <FindingCell findings={entry.findings} />
                    </div>
                    {entry.recovery && (
                      <div>
                        <p className="font-semibold">{keyLabel("recovery")}</p>
                        <RecoveryCell recovery={entry.recovery} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="font-semibold">{keyLabel("determinants")}</h3>
              <div className="space-y-2">
                <h4 className="font-medium">{keyLabel("environmental")}</h4>
                <BulletList items={determinants.environmental} />
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">{keyLabel("psychosocial")}</h4>
                <BulletList items={determinants.psychosocial} />
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">{keyLabel("genetic")}</h4>
                <p className="font-medium">{keyLabel("study_designs")}</p>
                <BulletList items={determinants.genetic.study_designs} />
                <p className="break-words">
                  {keyLabel("reported_upper_estimate_percent_of_variation")}:{" "}
                  {determinants.genetic.reported_upper_estimate_percent_of_variation}
                </p>
                <p className="font-medium">{keyLabel("traits")}</p>
                <BulletList items={determinants.genetic.traits} />
                <p className="font-medium">{keyLabel("proposed_mechanisms")}</p>
                <BulletList items={determinants.genetic.proposed_mechanisms} />
              </div>
              <p className="break-words">{determinants.clinical_implication}</p>
            </section>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}
