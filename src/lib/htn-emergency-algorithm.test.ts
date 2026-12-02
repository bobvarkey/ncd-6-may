import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  HTN_EMERGENCY_ALGORITHM as doc,
  NODE_IDS,
  allSimplePathsToTerminalOrCycle,
  formatRegimenReference,
  getNode,
  isTerminal,
  outgoingEdges,
  reachableNodeIds,
  resolveNext,
  resolveRegimen,
  sourceThresholds,
  evaluateSourceThresholds,
} from "@/lib/htn-emergency-algorithm";

describe("htn emergency algorithm data", () => {
  it("keeps the committed JSON unchanged", () => {
    const buf = readFileSync("src/data/htn-emergency-algorithm.json");
    expect(createHash("sha256").update(buf).digest("hex")).toBe(
      "c83549d250b0febcd496b6e92fe26d2ec4e8d519030af79f50cb96d66e06cb92",
    );
  });

  it("has 17 nodes and a valid entry", () => {
    expect(NODE_IDS).toHaveLength(17);
    expect(doc.algorithm.entry_node).toBe("initial_assessment");
    expect(NODE_IDS).toContain("initial_assessment");
  });

  it("has no missing edge targets and every node is reachable", () => {
    for (const id of NODE_IDS) for (const e of outgoingEdges(id)) expect(NODE_IDS).toContain(e.to);
    expect([...reachableNodeIds()].sort()).toEqual([...NODE_IDS].sort());
  });

  it("resolves every medication pointer", () => {
    for (const id of NODE_IDS) {
      const n = getNode(id);
      for (const p of [...(n.options ?? []), ...(n.adjunct_options ?? []), ...(n.reference_options ?? [])]) {
        expect(() => resolveRegimen(p)).not.toThrow();
      }
    }
    expect(() => resolveRegimen("labetalol.nope")).toThrow();
  });

  it("resolves every outgoing edge", () => {
    for (const id of NODE_IDS) {
      const node = getNode(id);
      for (const e of outgoingEdges(id)) {
        if (e.kind === "transition") expect(resolveNext(id, { [e.when!.field]: e.when!.equals })).toBe(e.to);
        if (e.kind === "otherwise") expect(resolveNext(id, { unmatched_field: "zzz" })).toBe(e.to);
        if (e.kind === "next") expect(resolveNext(id, {})).toBe(e.to);
      }
      if (node.terminal === true) expect(resolveNext(id, {})).toBeNull();
    }
  });

  it("routes clinical branches", () => {
    expect(resolveNext("initial_assessment", { obstetric_sustained_severe_hypertension: true, acute_target_organ_injury: "absent" })).toBe("obstetric");
    const inj = (v: string) => resolveNext("initial_assessment", { obstetric_sustained_severe_hypertension: false, acute_target_organ_injury: v });
    expect(inj("suspected_or_confirmed")).toBe("monitoring_and_iv_access");
    expect(inj("uncertain")).toBe("urgent_reassessment");
    expect(inj("absent")).toBe("severe_bp_without_injury");
    expect(resolveNext("initial_assessment", {})).toBe("urgent_reassessment");
    expect(resolveNext("monitoring_and_iv_access", { iv_treatment_available: true })).toBe("select_syndrome");
    expect(resolveNext("monitoring_and_iv_access", { iv_treatment_available: false })).toBe("urgent_transfer");
    expect(resolveNext("monitoring_and_iv_access", {})).toBe("urgent_transfer");
    const syn: Record<string, string> = {
      aortic_dissection: "aortic_dissection",
      acute_pulmonary_edema: "acute_pulmonary_edema",
      acute_coronary_syndrome: "acute_coronary_syndrome",
      intracerebral_hemorrhage: "stroke_protocol",
      acute_ischemic_stroke: "stroke_protocol",
      other_compelling_condition: "syndrome_specific_protocol",
      no_compelling_condition: "default_bp_target",
    };
    for (const [k, to] of Object.entries(syn)) expect(resolveNext("select_syndrome", { syndrome: k })).toBe(to);
    expect(resolveNext("select_syndrome", { syndrome: "unknown" })).toBe("syndrome_specific_protocol");
    expect(resolveNext("reassess_response", { response: "overshoot_or_hypoperfusion" })).toBe("overshoot");
    expect(resolveNext("reassess_response", { response: "stable_and_ready_for_oral_transition" })).toBe("oral_transition");
    expect(resolveNext("reassess_response", { response: "ongoing_or_inadequate_response" })).toBe("continue_protocol_or_escalate");
    expect(resolveNext("urgent_reassessment", {})).toBe("initial_assessment");
    expect(resolveNext("continue_protocol_or_escalate", {})).toBe("reassess_response");
    for (const id of ["obstetric", "aortic_dissection", "acute_pulmonary_edema", "acute_coronary_syndrome", "default_bp_target"]) {
      expect(resolveNext(id, {})).toBe("reassess_response");
    }
    expect(isTerminal("oral_transition")).toBe(true);
    expect(resolveNext("oral_transition", {})).toBeNull();
  });

  it("enumerates paths with only the two documented cycles", () => {
    const paths = allSimplePathsToTerminalOrCycle();
    const seen = new Set<string>();
    for (const { path, end } of paths) {
      path.forEach((p) => seen.add(p));
      const last = path[path.length - 1];
      if (end === "terminal") {
        expect(getNode(last).terminal).toBe(true);
      } else {
        const prev = path[path.length - 2];
        const ok =
          (prev === "urgent_reassessment" && last === "initial_assessment") ||
          (prev === "continue_protocol_or_escalate" && last === "reassess_response");
        expect(ok).toBe(true);
        expect(path.slice(0, -1)).toContain(last);
      }
    }
    expect([...seen].sort()).toEqual([...NODE_IDS].sort());
  });

  it("formats regimen references as reference text", () => {
    const text = formatRegimenReference("labetalol.aha_infusion");
    expect(text).toContain("Labetalol");
    expect(text).toContain("0.4 to 1 mg/kg/h");
    expect(text).not.toMatch(/\b(prescribe|order|Rx)\b/i);
  });
});

describe("source thresholds", () => {
  it("lists the obstetric threshold and aortic SBP target from the JSON", () => {
    const texts = sourceThresholds().map((t) => `${t.nodeId}:${t.text}`);
    expect(texts.some((t) => t.includes("obstetric") && t.includes("SBP >= 160") && t.includes("DBP >= 110"))).toBe(true);
    expect(texts.some((t) => t.includes("aortic_dissection") && t.includes("SBP <=") && t.includes("120"))).toBe(true);
  });

  it("evaluates entered BP without affecting routing", () => {
    const hits = evaluateSourceThresholds(170, 100);
    const obstetric = hits.find((h) => h.threshold.nodeId === "obstetric");
    expect(obstetric?.applies).toBe(true);
    expect(resolveNext("initial_assessment", { obstetric_sustained_severe_hypertension: false, acute_target_organ_injury: "absent" })).toBe(
      "severe_bp_without_injury",
    );
    expect(resolveNext("initial_assessment", { sbp_mmHg: 170, dbp_mmHg: 100, obstetric_sustained_severe_hypertension: false, acute_target_organ_injury: "absent" })).toBe(
      "severe_bp_without_injury",
    );
  });
});
