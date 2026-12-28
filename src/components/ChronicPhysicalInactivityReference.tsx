import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import doc from "@/data/chronic-physical-inactivity.json";

export const CHRONIC_PHYSICAL_INACTIVITY_ID = "chronic-physical-inactivity";

type OperatorValue = {
  operator?: string;
  value?: number;
  unit?: string;
  role?: string;
};

function keyLabel(key: string): string {
  return key.replace(/_/g, " ");
}

function formatOperatorValue(marker: OperatorValue): string {
  const parts: string[] = [];
  if (marker.operator) parts.push(marker.operator);
  if (typeof marker.value === "number") parts.push(String(marker.value));
  if (marker.unit) parts.push(marker.unit);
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

export function ChronicPhysicalInactivityReference() {
  const definitions = doc.definitions;
  const inactivity = definitions.physical_inactivity;
  const sedentary = definitions.sedentary_behavior;
  const assessment = doc.proposed_clinical_assessment;
  const exposure = assessment.persistent_exposure;
  const fitness = assessment.physical_fitness;

  return (
    <Card
        id={CHRONIC_PHYSICAL_INACTIVITY_ID}
        data-testid="chronic-physical-inactivity"
        className="scroll-mt-28 border-border/60"
      >
        <CardHeader className="py-4">
          <CardTitle className="text-lg break-words">{doc.title}</CardTitle>
        </CardHeader>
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
              </div>
            </section>
          </CardContent>
      </Card>
  );
}
