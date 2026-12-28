import { describe, expect, it } from "vitest";
import { CLINICAL_APPS, clinicalAppHost } from "@/data/clinical-apps";

/** The links exactly as supplied, normalised to https with a trailing slash. */
const EXPECTED_URLS = [
  "https://ataxia-eval-app.lovable.app/",
  "https://dementia-exam.lovable.app/",
  "https://easyanat.com/",
  "https://encephalitis.lovable.app/",
  "https://diabetes-treatment-complete.lovable.app/",
  "https://status-epilepticus.lovable.app/",
  "https://gait-and-falls.lovable.app/",
  "https://gait-metrics.lovable.app/",
  "https://infection-abx.lovable.app/",
  "https://www.mdcalc.com/",
  "https://huggingface.co/spaces/pedrottic/medgemma-2",
  "https://multiple-sclerosis.lovable.app/",
  "https://sono-guide-app.lovable.app/",
  "https://myositis-myopathy.lovable.app/",
  "https://neuropathy-eval.lovable.app/",
  "https://oncomeds.lovable.app/",
  "https://paraneoplasia.lovable.app/",
  "https://parkinson-diff-aide.lovable.app/",
  "https://radiology-interpretation.lovable.app/",
  "https://rheum-buddy.lovable.app/",
  "https://sleep-check.lovable.app",
  "https://stroke-diagnostic-compass.lovable.app/",
  "https://tinnitus-final.lovable.app/",
  "https://dizzy-diagnose.lovable.app",
];

describe("clinical apps directory", () => {
  it("offers every supplied companion app, and nothing else", () => {
    expect(CLINICAL_APPS.map((app) => app.url)).toEqual(EXPECTED_URLS);
  });

  it("is ordered alphabetically by display name", () => {
    const names = CLINICAL_APPS.map((app) => app.name);
    const sorted = [...names].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));
    expect(names).toEqual(sorted);
  });

  it("never opens an app over an unencrypted connection", () => {
    for (const app of CLINICAL_APPS) {
      expect(app.url.startsWith("https://")).toBe(true);
    }
  });

  it("gives every card a name, a one-line description and a readable host", () => {
    for (const app of CLINICAL_APPS) {
      expect(app.name.trim().length).toBeGreaterThan(0);
      expect(app.description.trim().length).toBeGreaterThan(0);
      expect(clinicalAppHost(app.url)).toBe(new URL(app.url).host);
    }
  });

  it("lists Vertigo as the dizzy-diagnose companion", () => {
    const vertigo = CLINICAL_APPS.find((app) => app.name === "Vertigo");
    expect(vertigo).toMatchObject({
      name: "Vertigo",
      url: "https://dizzy-diagnose.lovable.app",
      description: "Vertigo and dizziness diagnosis: bedside exam checklist and testing reference",
    });
    expect(clinicalAppHost(vertigo?.url ?? "")).toBe("dizzy-diagnose.lovable.app");
  });

  it("lists MedGemma Online as the Hugging Face space, showing only its host", () => {
    const medgemma = CLINICAL_APPS.find((app) => app.name === "MedGemma Online");
    expect(medgemma).toMatchObject({
      name: "MedGemma Online",
      url: "https://huggingface.co/spaces/pedrottic/medgemma-2",
    });
    expect(clinicalAppHost(medgemma?.url ?? "")).toBe("huggingface.co");
  });

  it("shows each app once", () => {
    const urls = CLINICAL_APPS.map((app) => app.url);
    expect(new Set(urls).size).toBe(urls.length);
    const names = CLINICAL_APPS.map((app) => app.name);
    expect(new Set(names).size).toBe(names.length);
  });
});
