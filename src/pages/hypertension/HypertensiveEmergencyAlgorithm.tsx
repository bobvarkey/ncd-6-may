import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  HTN_EMERGENCY_ALGORITHM,
  NODE_IDS,
  SOURCE_NOTES,
  formatRegimenReference,
  getNode,
  isTerminal,
  outgoingEdges,
  referenceUrl,
  resolveNext,
} from "@/lib/htn-emergency-algorithm";

const doc = HTN_EMERGENCY_ALGORITHM;
const INPUT_DESCRIPTIONS = doc.algorithm.inputs;

const humanize = (id: string) => {
  const s = id.replace(/_/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
};

const yesNo = [
  { label: "Yes", value: true },
  { label: "No", value: false },
];

const toOptions = (field: string) =>
  (INPUT_DESCRIPTIONS[field] as string[]).map((v) => ({ label: humanize(v), value: v as unknown }));

// Which inputs the current node's transitions need.
const INPUT_FIELDS: Record<string, { field: string; options: { label: string; value: unknown }[] }[]> = {
  initial_assessment: [
    { field: "obstetric_sustained_severe_hypertension", options: yesNo },
    { field: "acute_target_organ_injury", options: toOptions("acute_target_organ_injury") },
  ],
  monitoring_and_iv_access: [{ field: "iv_treatment_available", options: yesNo }],
  select_syndrome: [{ field: "syndrome", options: toOptions("syndrome") }],
  reassess_response: [{ field: "response", options: toOptions("response") }],
};

const describe = (field: string) => {
  const d = INPUT_DESCRIPTIONS[field];
  return typeof d === "string" ? d : undefined;
};

function Pointers({ title, pointers }: { title: string; pointers: string[] }) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-foreground">{title}</p>
      {pointers.map((p) => (
        <pre
          key={p}
          className="whitespace-pre-wrap break-words rounded-md border border-border bg-muted/40 p-2 text-xs text-foreground font-sans"
        >
          {formatRegimenReference(p)}
        </pre>
      ))}
    </div>
  );
}

function MedicationReference({ nodeId }: { nodeId: string }) {
  const node = getNode(nodeId);
  const has =
    node.options?.length || node.adjunct_options?.length || node.reference_options?.length ||
    node.avoid_drugs?.length || node.additional_protocol_agents?.length;
  if (!has) return null;
  return (
    <section className="space-y-3 rounded-md border border-border p-3" data-testid="htn-medication-reference">
      <h3 className="text-sm font-semibold text-foreground">Medication reference only</h3>
      <p className="text-xs text-muted-foreground">Cited reference text from the source document.</p>
      {node.options && <Pointers title="Options in source" pointers={node.options} />}
      {node.adjunct_options && <Pointers title="Adjunct options in source" pointers={node.adjunct_options} />}
      {node.reference_options && <Pointers title="Reference options in source" pointers={node.reference_options} />}
      {node.additional_protocol_agents && (
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">Additional protocol agents</p>
          <ul className="list-disc pl-5 text-sm text-foreground">
            {node.additional_protocol_agents.map((a) => (
              <li key={a}>
                {a} <span className="text-muted-foreground">— no dosing entry in this source document.</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {node.avoid_drugs && (
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">Drugs flagged to avoid</p>
          <ul className="list-disc pl-5 text-sm text-foreground space-y-1">
            {node.avoid_drugs.map((k) => {
              const drug = doc.medications[k];
              return (
                <li key={k}>
                  {drug?.name ?? humanize(k)}
                  {drug?.contraindications?.length ? (
                    <div className="text-xs text-muted-foreground">Contraindications in source: {drug.contraindications.join("; ")}.</div>
                  ) : null}
                  {drug?.cautions?.length ? (
                    <div className="text-xs text-muted-foreground">Cautions in source: {drug.cautions.join("; ")}.</div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}

function formatStructured(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value)) return value.map((item) => formatStructured(item)).join("\n");
  if (typeof value === "object") {
    const o = value as Record<string, unknown>;
    if ("field" in o && "operator" in o && "value" in o) {
      return `${o.field} ${o.operator} ${o.value}${o.unit ? ` ${o.unit}` : ""}`;
    }
    if ("operator" in o && "value" in o) {
      const skip = new Set(["operator", "value", "unit"]);
      const rest = Object.entries(o)
        .filter(([k]) => !skip.has(k))
        .map(([k, v]) => (k === "within_min" ? `within ${formatStructured(v)} min` : `${humanize(k)} ${formatStructured(v)}`));
      return [`${o.operator} ${o.value}${o.unit ? ` ${o.unit}` : ""}`, ...rest].join(", ");
    }
    if (Array.isArray(o.any)) return `Any of: ${o.any.map(formatStructured).join("; ")}`;
    if (Array.isArray(o.time_window_h) && o.time_window_h.length === 2) {
      const rest = Object.entries(o)
        .filter(([k]) => k !== "time_window_h")
        .map(([k, v]) => `${humanize(k)}: ${formatStructured(v)}`);
      return [`Time window ${o.time_window_h[0]}–${o.time_window_h[1]} h`, ...rest].join("; ");
    }
    return Object.entries(o).map(([k, v]) => `${humanize(k)}: ${formatStructured(v)}`).join("; ");
  }
  return String(value);
}

const Structured = ({ value }: { value: unknown }) => (
  <pre className="whitespace-pre-wrap break-words rounded-md border border-border bg-muted/40 p-2 text-xs text-foreground font-sans">
    {formatStructured(value)}
  </pre>
);

type AlgorithmProps = {
  hideHeading?: boolean;
  hideDisclaimer?: boolean;
  hideObstetricBpFields?: boolean;
  restartLabel?: string;
};

export default function HypertensiveEmergencyAlgorithm({
  hideHeading = false,
  hideDisclaimer = false,
  hideObstetricBpFields = false,
  restartLabel = "Restart",
}: AlgorithmProps = {}) {
  const [history, setHistory] = useState<string[]>([doc.algorithm.entry_node]);
  const [inputs, setInputs] = useState<Record<string, unknown>>({});
  const [sbp, setSbp] = useState("");
  const [dbp, setDbp] = useState("");

  const nodeId = history[history.length - 1];
  const node = getNode(nodeId);
  const terminal = isTerminal(nodeId);
  const fields = INPUT_FIELDS[nodeId] ?? [];
  const branching = !!node.transitions?.length;
  const needed = Array.from(new Set((node.transitions ?? []).map((t) => t.when.field)));
  const ready = !branching || needed.every((f) => inputs[f] !== undefined);

  const go = () => {
    const next = resolveNext(nodeId, inputs);
    if (next) {
      setHistory((h) => [...h, next]);
      setInputs({});
    }
  };
  const back = () => {
    setHistory((h) => h.slice(0, -1));
    setInputs({});
  };
  const restart = () => {
    setHistory([doc.algorithm.entry_node]);
    setInputs({});
  };

  return (
    <div data-testid="htn-emergency-algorithm" className="space-y-4 text-foreground">
      {hideHeading ? (
        <p className="text-xs text-muted-foreground">Version {doc.version} · {doc.date}</p>
      ) : (
        <div>
          <h2 className="text-lg font-semibold text-foreground">{doc.title}</h2>
          <p className="text-xs text-muted-foreground">Version {doc.version} · {doc.date}</p>
        </div>
      )}

      {!hideDisclaimer && (
        <>
          <Alert variant="destructive" data-testid="htn-emergency-disclaimer">
            <AlertDescription>{doc.intended_use}</AlertDescription>
          </Alert>
          <p className="text-xs text-muted-foreground">
            This tool shows medication reference text only and does not generate medication orders.
          </p>
        </>
      )}

      <nav aria-label="Path" className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
        {history.map((id, i) => (
          <span key={`${id}-${i}`} className={i === history.length - 1 ? "font-medium text-foreground" : ""}>
            {humanize(id)}
            {i < history.length - 1 && " ›"}
          </span>
        ))}
      </nav>

      <div className="flex gap-2">
        {history.length > 1 && (
          <Button type="button" variant="outline" size="sm" onClick={back}>Back</Button>
        )}
        <Button type="button" variant="outline" size="sm" onClick={restart}>{restartLabel}</Button>
      </div>

      <Card className="border-border" data-testid="htn-current-node" data-node-id={nodeId}>
        <CardHeader className="pb-2">
          <CardTitle className="flex flex-wrap items-center gap-2 text-base text-foreground">
            {humanize(nodeId)}
            {terminal && <Badge variant="secondary">Handoff or exit</Badge>}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {node.applies_to && (
            <p className="text-sm text-foreground"><span className="font-medium">Applies to: </span>{node.applies_to}</p>
          )}
          {node.actions && (
            <ul className="list-disc space-y-1 pl-5 text-sm text-foreground">
              {node.actions.map((a) => <li key={a}>{a}</li>)}
            </ul>
          )}
          {node.threshold_mmHg !== undefined && (
            <div><p className="text-sm font-medium text-foreground">Threshold (mmHg)</p><Structured value={node.threshold_mmHg} /></div>
          )}
          {node.sbp_target !== undefined && (
            <div><p className="text-sm font-medium text-foreground">SBP target</p><Structured value={node.sbp_target} /></div>
          )}
          {node.targets !== undefined && (
            <div><p className="text-sm font-medium text-foreground">Targets</p><Structured value={node.targets} /></div>
          )}

          {nodeId === "obstetric" && !hideObstetricBpFields && (
            <div className="grid grid-cols-2 gap-2">
              <label className="text-xs text-muted-foreground">
                {describe("sbp_mmHg")} (display only)
                <input
                  inputMode="numeric"
                  value={sbp}
                  onChange={(e) => setSbp(e.target.value)}
                  className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1 text-sm text-foreground"
                  aria-label="SBP mmHg"
                />
              </label>
              <label className="text-xs text-muted-foreground">
                {describe("dbp_mmHg")} (display only)
                <input
                  inputMode="numeric"
                  value={dbp}
                  onChange={(e) => setDbp(e.target.value)}
                  className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1 text-sm text-foreground"
                  aria-label="DBP mmHg"
                />
              </label>
            </div>
          )}

          <MedicationReference nodeId={nodeId} />

          {node.source_ids && (
            <p className="text-xs text-muted-foreground break-words">
              Sources:{" "}
              {node.source_ids.map((id, i) => (
                <span key={id}>
                  {i > 0 && ", "}
                  <a href={referenceUrl(id)} target="_blank" rel="noopener noreferrer" className="underline">{id}</a>
                </span>
              ))}
            </p>
          )}

          {fields.map(({ field, options }) => (
            <fieldset key={field} className="space-y-2">
              <legend className="text-sm font-medium text-foreground">{humanize(field)}</legend>
              {describe(field) && <p className="text-xs text-muted-foreground">{describe(field)}</p>}
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={humanize(field)}>
                {options.map((o) => (
                  <Button
                    key={o.label}
                    type="button"
                    size="sm"
                    role="radio"
                    aria-checked={inputs[field] === o.value}
                    variant={inputs[field] === o.value ? "default" : "outline"}
                    onClick={() => setInputs((prev) => ({ ...prev, [field]: o.value }))}
                  >
                    {o.label}
                  </Button>
                ))}
              </div>
            </fieldset>
          ))}

          {terminal ? (
            <p className="text-sm font-medium text-foreground">End of pathway</p>
          ) : (
            <Button type="button" onClick={go} disabled={!ready}>Continue</Button>
          )}
        </CardContent>
      </Card>

      <Collapsible>
        <CollapsibleTrigger className="flex items-center gap-1 text-sm font-medium text-foreground">
          <ChevronDown className="h-4 w-4" /> Source notes
        </CollapsibleTrigger>
        <CollapsibleContent>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-muted-foreground">
            {SOURCE_NOTES.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </CollapsibleContent>
      </Collapsible>

      <Collapsible>
        <CollapsibleTrigger className="flex items-center gap-1 text-sm font-medium text-foreground">
          <ChevronDown className="h-4 w-4" /> References
        </CollapsibleTrigger>
        <CollapsibleContent>
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            {Object.entries(doc.references).map(([id, url]) => (
              <li key={id} className="break-all">
                <span className="text-foreground">{id}</span>:{" "}
                <a href={url} target="_blank" rel="noopener noreferrer" className="underline">{url}</a>
              </li>
            ))}
          </ul>
        </CollapsibleContent>
      </Collapsible>

      <Collapsible>
        <CollapsibleTrigger className="flex items-center gap-1 text-sm font-medium text-foreground">
          <ChevronDown className="h-4 w-4" /> Node map
        </CollapsibleTrigger>
        <CollapsibleContent>
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            {NODE_IDS.map((id) => (
              <li key={id}>
                <span className="text-foreground">{humanize(id)}</span>
                {isTerminal(id)
                  ? " — handoff or exit"
                  : ` → ${Array.from(new Set(outgoingEdges(id).map((e) => humanize(e.to)))).join(", ")}`}
              </li>
            ))}
          </ul>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
