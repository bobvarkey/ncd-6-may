import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import GLP1Administration from "./GLP1Administration";

describe("GLP1Administration daily checklist", () => {
  it("places the daily checklist between the image checklist and Quick Reference", () => {
    render(
      <MemoryRouter>
        <GLP1Administration />
      </MemoryRouter>,
    );

    const card = document.getElementById("glp1-daily-checklist");
    expect(card).not.toBeNull();

    const image = screen.getByAltText("Obesity GLP-1 Treatment Checklist");
    const heading = screen.getByRole("heading", { name: "Quick Reference" });

    expect(image.compareDocumentPosition(card!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(card!.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
