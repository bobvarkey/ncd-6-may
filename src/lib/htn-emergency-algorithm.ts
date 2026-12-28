import algorithmDoc from "@/data/htn-emergency-algorithm.json";

export interface AlgorithmTransition {
  when: { field: string; equals: unknown };
  to: string;
}

export interface AlgorithmNode {
  actions?: string[];
  transitions?: AlgorithmTransition[];
  otherwise?: string;
  next?: string;
  terminal?: boolean;
  threshold_mmHg?: unknown;
  sbp_target?: unknown;
  targets?: unknown[];
  applies_to?: string;
  options?: string[];
  adjunct_options?: string[];
  reference_options?: string[];
  avoid_drugs?: string[];
  additional_protocol_agents?: string[];
  source_ids?: string[];
}

export interface Regimen {
  route?: string;
  purpose?: string;
  source_ids?: string[];
  [key: string]: unknown;
}

export interface Drug {
  name: string;
  contraindications?: string[];
  cautions?: string[];
  regimens: Record<string, Regimen>;
}

export interface HtnEmergencyDocument {
  title: string;
  version: string;
  date: string;
  input_document: unknown;
  intended_use: string;
  algorithm: {
    entry_node: string;
    transition_semantics: string;
    inputs: Record<string, string | string[]>;
    nodes: Record<string, AlgorithmNode>;
  };
  medications: Record<string, Drug>;
  source_notes: string[];
  references: Record<string, string>;
}

export type EdgeKind = "transition" | "otherwise" | "next";
export interface OutgoingEdge {
  kind: EdgeKind;
  to: string;
  when?: { field: string; equals: unknown };
}

export const HTN_EMERGENCY_ALGORITHM = algorithmDoc as unknown as HtnEmergencyDocument;

const NODES = HTN_EMERGENCY_ALGORITHM.algorithm.nodes;
const ENTRY = HTN_EMERGENCY_ALGORITHM.algorithm.entry_node;

export const NODE_IDS: string[] = Object.keys(NODES);

export function getNode(id: string): AlgorithmNode {
  const node = NODES[id];
  if (!node) throw new Error(`Unknown algorithm node: ${id}`);
  return node;
}

export function resolveNext(nodeId: string, inputs: Record<string, unknown>): string | null {
  const node = getNode(nodeId);
  if (Array.isArray(node.transitions)) {
    for (const t of node.transitions) {
      if (inputs[t.when.field] === t.when.equals) return t.to;
    }
  }
  if (node.otherwise !== undefined) return node.otherwise;
  if (node.next !== undefined) return node.next;
  if (node.terminal === true) return null;
  throw new Error(`Malformed algorithm node: ${nodeId}`);
}

export function isTerminal(nodeId: string): boolean {
  return getNode(nodeId).terminal === true;
}

export function outgoingEdges(nodeId: string): OutgoingEdge[] {
  const node = getNode(nodeId);
  const edges: OutgoingEdge[] = [];
  for (const t of node.transitions ?? []) {
    edges.push({ kind: "transition", to: t.to, when: { field: t.when.field, equals: t.when.equals } });
  }
  if (node.otherwise !== undefined) edges.push({ kind: "otherwise", to: node.otherwise });
  if (node.next !== undefined) edges.push({ kind: "next", to: node.next });
  return edges;
}

export function reachableNodeIds(): string[] {
  const seen = new Set<string>([ENTRY]);
  const queue = [ENTRY];
  while (queue.length) {
    const id = queue.shift() as string;
    for (const e of outgoingEdges(id)) {
      if (!seen.has(e.to)) {
        seen.add(e.to);
        queue.push(e.to);
      }
    }
  }
  return Array.from(seen);
}

export function allSimplePathsToTerminalOrCycle(): { path: string[]; end: "terminal" | "cycle" }[] {
  const results: { path: string[]; end: "terminal" | "cycle" }[] = [];
  const walk = (path: string[]) => {
    const current = path[path.length - 1];
    const edges = outgoingEdges(current);
    if (edges.length === 0) {
      results.push({ path, end: "terminal" });
      return;
    }
    const targets = Array.from(new Set(edges.map((e) => e.to)));
    for (const to of targets) {
      if (path.includes(to)) results.push({ path: [...path, to], end: "cycle" });
      else walk([...path, to]);
    }
  };
  walk([ENTRY]);
  return results;
}

export function resolveRegimen(pointer: string) {
  const [drugKey, regimenKey] = pointer.split(".");
  const drug = HTN_EMERGENCY_ALGORITHM.medications[drugKey];
  if (!drug) throw new Error(`Unknown medication: ${pointer}`);
  const regimen = drug.regimens?.[regimenKey];
  if (!regimen) throw new Error(`Unknown regimen: ${pointer}`);
  return { drugKey, drug, regimenKey, regimen };
}

const humanKey = (k: string) => k.replace(/_/g, " ");

function formatValue(v: unknown): string {
  if (v === null || v === undefined) return "";
  if (Array.isArray(v)) return v.map(formatValue).join(", ");
  if (typeof v === "object") {
    const o = v as Record<string, unknown>;
    if ("min" in o && "max" in o) {
      return `${o.min} to ${o.max}${o.unit ? ` ${o.unit}` : ""}`;
    }
    if ("value" in o) return `${o.value}${o.unit ? ` ${o.unit}` : ""}`;
    return Object.entries(o)
      .map(([k, val]) => `${humanKey(k)} ${formatValue(val)}`)
      .join("; ");
  }
  return String(v);
}

export function formatRegimenReference(pointer: string): string {
  const { drug, regimenKey, regimen } = resolveRegimen(pointer);
  const lines: string[] = [`Cited reference regimen: ${drug.name} (${humanKey(regimenKey)}).`];
  for (const [k, v] of Object.entries(regimen)) {
    if (k === "source_ids") continue;
    const label = k === "route" ? "Route in source" : k === "purpose" ? "Purpose in source" : `Dose, rate, interval or detail in source (${humanKey(k)})`;
    const text = formatValue(v);
    lines.push(`${label}: ${text}${/[.!?]$/.test(text) ? "" : "."}`);
  }
  if (drug.contraindications?.length) lines.push(`Contraindications in source: ${drug.contraindications.join("; ")}.`);
  if (drug.cautions?.length) lines.push(`Cautions in source: ${drug.cautions.join("; ")}.`);
  return lines.join("\n");
}

export const SOURCE_NOTES: string[] = HTN_EMERGENCY_ALGORITHM.source_notes;

export function referenceUrl(id: string): string | undefined {
  return HTN_EMERGENCY_ALGORITHM.references[id];
}


export type ThresholdKind = "threshold_mmHg" | "sbp_target";

export interface SourceThreshold {
  id: string;
  nodeId: string;
  kind: ThresholdKind;
  text: string;
}

function compare(operator: string, left: number, right: number): boolean {
  if (operator === ">=") return left >= right;
  if (operator === "<=") return left <= right;
  if (operator === ">") return left > right;
  if (operator === "<") return left < right;
  if (operator === "==" || operator === "=") return left === right;
  throw new Error(`Unsupported comparison operator: ${operator}`);
}

function clauseText(clause: Record<string, unknown>): string {
  if (Array.isArray(clause.any)) {
    return (clause.any as Record<string, unknown>[]).map(clauseText).join(" or ");
  }
  const field = clause.field === "sbp_mmHg" ? "SBP" : clause.field === "dbp_mmHg" ? "DBP" : humanKey(String(clause.field ?? ""));
  const unit = clause.unit ? ` ${clause.unit}` : " mmHg";
  return `${field} ${clause.operator} ${clause.value}${unit}`;
}

function evalClause(clause: Record<string, unknown>, sbp: number | null, dbp: number | null): boolean | null {
  if (Array.isArray(clause.any)) {
    const parts = (clause.any as Record<string, unknown>[]).map((c) => evalClause(c, sbp, dbp));
    if (parts.some((p) => p === true)) return true;
    if (parts.every((p) => p === false)) return false;
    return null;
  }
  const field = clause.field;
  const measured = field === "sbp_mmHg" ? sbp : field === "dbp_mmHg" ? dbp : null;
  if (measured === null) return null;
  return compare(String(clause.operator), measured, Number(clause.value));
}

export function sourceThresholds(): SourceThreshold[] {
  const list: SourceThreshold[] = [];
  for (const id of NODE_IDS) {
    const node = getNode(id);
    if (node.threshold_mmHg && typeof node.threshold_mmHg === "object") {
      list.push({
        id: `${id}.threshold_mmHg`,
        nodeId: id,
        kind: "threshold_mmHg",
        text: clauseText(node.threshold_mmHg as Record<string, unknown>),
      });
    }
    if (node.sbp_target && typeof node.sbp_target === "object") {
      const t = node.sbp_target as Record<string, unknown>;
      const extra = t.within_min !== undefined ? `, within ${t.within_min} min` : "";
      list.push({
        id: `${id}.sbp_target`,
        nodeId: id,
        kind: "sbp_target",
        text: `SBP ${t.operator} ${t.value}${t.unit ? ` ${t.unit}` : " mmHg"}${extra}`,
      });
    }
  }
  return list;
}

export function evaluateSourceThresholds(sbp: number | null, dbp: number | null): { threshold: SourceThreshold; applies: boolean | null }[] {
  return sourceThresholds().map((threshold) => {
    const node = getNode(threshold.nodeId);
    if (threshold.kind === "threshold_mmHg") {
      return { threshold, applies: evalClause(node.threshold_mmHg as Record<string, unknown>, sbp, dbp) };
    }
    const t = node.sbp_target as Record<string, unknown>;
    const applies = sbp === null ? null : compare(String(t.operator), sbp, Number(t.value));
    return { threshold, applies };
  });
}

export type MedicationGroup = "oral" | "iv" | "other";

export function classifyRoute(route?: string): MedicationGroup {
  const r = (route ?? "").toUpperCase();
  if (r.startsWith("IV")) return "iv";
  if (r === "PO" || r === "SL" || r.startsWith("PO") || r.startsWith("ORAL")) return "oral";
  return "other";
}

export function medicationCatalog() {
  return Object.entries(HTN_EMERGENCY_ALGORITHM.medications).map(([key, drug]) => {
    const regimens = Object.entries(drug.regimens).map(([regimenKey, regimen]) => ({
      regimenKey,
      pointer: `${key}.${regimenKey}`,
      group: classifyRoute(regimen.route),
      reference: formatRegimenReference(`${key}.${regimenKey}`),
    }));
    return {
      key,
      name: drug.name,
      contraindications: drug.contraindications ?? [],
      cautions: drug.cautions ?? [],
      regimens,
    };
  });
}
