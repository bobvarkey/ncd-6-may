import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import PpglDiagnosticAlgorithm from "@/components/hypertension/PpglDiagnosticAlgorithm";

afterEach(cleanup);

const renderPanel = () => render(<PpglDiagnosticAlgorithm />);

describe("PPGL diagnostic algorithm panel", () => {
  it("opens with the PCC / PGL / PPGL naming", () => {
    renderPanel();
    const panel = screen
      .getByRole("heading", { name: /PPGL Diagnostic Algorithm/ })
      .closest("div");
    expect(panel?.textContent).toContain(
      "Pheochromocytomas (PCC) and paragangliomas (PGL), referred to as PPGL",
    );
  });

  it("offers both metanephrine test branches", () => {
    renderPanel();
    const panel = document.getElementById("ppgl-diagnostic-algorithm");
    expect(panel?.textContent).toContain("Plasma metanephrines + 3MT");
    expect(panel?.textContent).toContain("24 h urine metanephrines");
  });

  it("shows the three fold-change bands with the clonidine step", () => {
    renderPanel();
    const panel = document.getElementById("ppgl-diagnostic-algorithm");
    expect(panel?.textContent).toContain("Below 1× ULN");
    expect(panel?.textContent).toContain("1–2× ULN");
    expect(panel?.textContent).toContain("Above 2× ULN");
    expect(panel?.textContent).toContain("Clonidine suppression test");
  });

  it("lists anatomical and functional imaging", () => {
    renderPanel();
    const panel = document.getElementById("ppgl-diagnostic-algorithm");
    expect(panel?.textContent).toContain("CT/MRI with contrast");
    expect(panel?.textContent).toContain("64Cu/68Ga-DOTATATE");
    expect(panel?.textContent).toContain("123I-MIBG");
  });

  it("keeps the diagnostic limitations in the panel", () => {
    renderPanel();
    const panel = document.getElementById("ppgl-diagnostic-algorithm");
    expect(panel?.textContent).toContain("Diagnostic limitations");
    expect(panel?.textContent).toContain("false negatives");
    expect(panel?.textContent).toContain("false positive");
  });
});
