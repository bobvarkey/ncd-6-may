import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import IronTherapy from "./IronTherapy";
import rlsIronTreatmentCombined from "@/assets/rls-iron-treatment-combined.png.asset.json";
import { IMAGE_CATALOG } from "@/data/clinical-image-catalog";
import { IMAGE_SECTION_MAP } from "@/data/section-image-map";

beforeAll(() => {
  class ResizeObserverMock {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", ResizeObserverMock);
});

function openRlsSection() {
  render(<IronTherapy />);
  fireEvent.click(screen.getByRole("button", { name: /IV Iron Replacement Therapy/i }));
  fireEvent.click(screen.getByRole("button", { name: /Iron Parameters — Visual References/i }));
}

describe("combined RLS iron treatment algorithm", () => {
  it("renders the combined adult and pediatric algorithm inside the RLS section", () => {
    openRlsSection();

    expect(
      screen.getByRole("heading", {
        name: "Combined Iron Treatment Algorithm — Adult RLS and Child RLS / PLMD",
      })
    ).toBeInTheDocument();

    const image = screen.getByRole("img", {
      name: /combined iron treatment algorithm for restless legs syndrome/i,
    });
    expect(image).toHaveAttribute("src", rlsIronTreatmentCombined.url);
  });

  it("lists the combined algorithm once in the image catalog", () => {
    const matches = IMAGE_CATALOG.filter((img) => img.id === "rls-iron-treatment-combined");

    expect(matches).toHaveLength(1);
    expect(matches[0].src).toBe(rlsIronTreatmentCombined.url);
    expect(matches[0].category).toBe("Anemia & Coagulation");
    expect(matches[0].sourcePages).toEqual([{ label: "Iron Therapy", path: "/anemia" }]);
  });

  it("maps the combined algorithm to the Iron Therapy section", () => {
    const placement = IMAGE_SECTION_MAP.find((entry) => entry.id === "rls-iron-treatment-combined");

    expect(placement).toBeDefined();
    expect(placement?.sections).toEqual(["Anemia · Iron Therapy"]);
    expect(placement?.access).toBe("linked");
  });
});
