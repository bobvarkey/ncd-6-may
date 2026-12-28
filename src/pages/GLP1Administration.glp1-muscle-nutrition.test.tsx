import { afterEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import GLP1Administration from "./GLP1Administration";

const EN = "\u2013";

afterEach(() => {
  window.location.hash = "";
});

describe("GLP1Administration muscle and nutrition recommendations", () => {
  it("places the card after the daily checklist and before Quick Reference", () => {
    render(
      <MemoryRouter>
        <GLP1Administration />
      </MemoryRouter>,
    );

    const checklist = document.getElementById("glp1-daily-checklist");
    const card = document.getElementById("glp1-muscle-nutrition");
    expect(checklist).not.toBeNull();
    expect(card).not.toBeNull();
    expect(checklist!.contains(card)).toBe(false);

    const image = screen.getByAltText("Obesity GLP-1 Treatment Checklist");
    const quickReference = screen.getByRole("heading", { name: "Quick Reference" });
    const dosing = screen.getByRole("heading", { name: "GLP-1 Medications & Dosing" });

    expect(image.compareDocumentPosition(card!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(checklist!.compareDocumentPosition(card!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(card!.compareDocumentPosition(quickReference) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(quickReference.compareDocumentPosition(dosing) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    expect(card).toHaveTextContent("Preserving muscle and nutrition during GLP-1 therapy");
    expect(card).toHaveTextContent("Hypoglycaemia");
    expect(card).toHaveTextContent("anaemia");
    expect(card).not.toHaveTextContent("hypoglycemia");
    expect(card).not.toHaveTextContent("anemia");
    expect(card!.textContent).toContain(`1.2${EN}1.6`);
    expect(card!.textContent).toContain(`2${EN}3`);
    expect(card!.textContent).toContain(`multivitamin${EN}mineral`);
    expect(card!.textContent).not.toContain("1.2-1.6");
    expect(card!.textContent).not.toContain("multivitamin-mineral");
  });

  it("scrolls the card into view on /obesity/glp1-dosing#glp1-muscle-nutrition", () => {
    const calls: { id: string; arg: unknown }[] = [];
    const original = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function (this: Element, arg?: unknown) {
      calls.push({ id: this.id, arg });
    };
    window.location.hash = "#glp1-muscle-nutrition";

    render(
      <MemoryRouter>
        <GLP1Administration />
      </MemoryRouter>,
    );

    expect(calls).toEqual([{ id: "glp1-muscle-nutrition", arg: { block: "start" } }]);
    Element.prototype.scrollIntoView = original;
  });
});
