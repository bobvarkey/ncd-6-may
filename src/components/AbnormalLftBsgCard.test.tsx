import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import LiverMiniApp from "@/pages/liver/LiverMiniApp";
import { ABNORMAL_LFT_BSG_ID } from "./AbnormalLftBsgCard";

const VERBATIM_BULLETS = [
  "Any abnormal liver function test, no matter how much or for how long, warrants investigation and fibrosis staging.",
  "Two-step fibrosis assessment: FIB-4 <1.3 (<2.0 if >65 years) rules out advanced disease. If higher: ELF (Enhanced Liver Fibrosis) or elastography. Fibrosis if LSM (Liver Stiffness Measurement): ≥10 kPa fasting or ELF ≥9.8. This is the same threshold for MASLD, MetALD, ALD and viral hepatitis.",
  "Beware a \"low\" FIB-4 (60% sensitivity); it does not rule it out.",
  "If ALT >350 or >10× the upper limit, test for HAV IgM, HEV IgM, EBV and CMV. Ferritin and transferrin saturation for hemochromatosis. Cholestasis + inflammatory bowel disease: order direct MRCP.",
];

afterEach(() => {
  window.location.hash = "";
});

describe("Abnormal LFT (BSG) card", () => {
  it("renders at the top of the Liver Test Interpretation page with the anchor and verbatim bullets", () => {
    render(<LiverMiniApp />);

    const anchors = document.querySelectorAll(`#${ABNORMAL_LFT_BSG_ID}`);
    expect(anchors).toHaveLength(1);
    const card = anchors[0] as HTMLElement;

    const items = [...card.querySelectorAll("li")].map((li) => li.textContent);
    expect(items).toEqual(VERBATIM_BULLETS);
    expect(card).toHaveTextContent("Source: BSG 2026");
    expect(card.textContent).not.toMatch(/\p{Extended_Pictographic}/u);

    const header = screen.getByText("Liver Test Interpretation — Primary Care");
    const pearl = screen.getByText("Liver Triage Pearl");
    expect(header.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(card.compareDocumentPosition(pearl) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("scrolls to the card when opened with #abnormal-lft-bsg", async () => {
    window.location.hash = "#abnormal-lft-bsg";
    const calls: string[] = [];
    const original = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function () {
      calls.push((this as Element).id);
    };
    try {
      render(<LiverMiniApp />);
      await new Promise((r) => setTimeout(r, 120));
      expect(calls).toContain(ABNORMAL_LFT_BSG_ID);
    } finally {
      Element.prototype.scrollIntoView = original;
    }
  });
});
