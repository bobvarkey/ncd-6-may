import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SEARCH_ITEMS } from "@/components/CommandPalette/CommandPalette";
import { IMAGE_CATALOG } from "@/data/clinical-image-catalog";
import { IMAGE_SECTION_MAP } from "@/data/section-image-map";
import HypertensionOverview from "./HypertensionOverview";
import HypertensionTab from "./HypertensionTab";
import {
  ADA_2027_HTN_DIABETES_ALT,
  ADA_2027_HTN_DIABETES_CAPTION,
  ADA_2027_HTN_DIABETES_GALLERY_LABEL,
  ADA_2027_HTN_DIABETES_ID,
  ADA_2027_HTN_DIABETES_IMAGE_BYTES,
  ADA_2027_HTN_DIABETES_IMAGE_PATH,
  ADA_2027_HTN_DIABETES_IMAGE_SHA256,
  ADA_2027_HTN_DIABETES_OVERVIEW_PATH,
  ADA_2027_HTN_DIABETES_SEARCH,
  ADA_2027_HTN_DIABETES_SRC,
  ADA_2027_HTN_DIABETES_TAB_PATH,
} from "./ada2027HtnDiabetes";

const originalScrollIntoView = Element.prototype.scrollIntoView;

afterEach(() => {
  window.location.hash = "";
  Element.prototype.scrollIntoView = originalScrollIntoView;
  vi.restoreAllMocks();
});

describe("ADA 2027 hypertension in diabetes figure", () => {
  it("keeps the committed JPEG byte-for-byte", () => {
    const buf = readFileSync(ADA_2027_HTN_DIABETES_IMAGE_PATH);
    expect(buf.byteLength).toBe(ADA_2027_HTN_DIABETES_IMAGE_BYTES);
    expect(createHash("sha256").update(buf).digest("hex")).toBe(ADA_2027_HTN_DIABETES_IMAGE_SHA256);
  });

  it("renders the zoomable figure under the stable anchor in Target Blood Pressure Guidelines", () => {
    render(<HypertensionOverview />);

    expect(screen.getByText("Target Blood Pressure Guidelines")).toBeInTheDocument();
    expect(screen.getByText("Diabetes")).toBeInTheDocument();
    expect(screen.getAllByText("< 130/80 mmHg").length).toBeGreaterThan(0);

    const anchors = document.querySelectorAll(`#${ADA_2027_HTN_DIABETES_ID}`);
    expect(anchors).toHaveLength(1);
    const anchor = anchors[0] as HTMLElement;

    const image = screen.getByRole("img", { name: ADA_2027_HTN_DIABETES_ALT });
    expect(image).toHaveAttribute("src", ADA_2027_HTN_DIABETES_SRC);
    expect(image.className).toContain("w-full");
    expect(image.className).toContain("bg-white");
    expect(anchor).toContainElement(image);
    expect(screen.getByText(ADA_2027_HTN_DIABETES_CAPTION)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: `Zoom: ${ADA_2027_HTN_DIABETES_ALT}` }));
    const dialog = screen.getByRole("dialog");
    expect(dialog.querySelector("img")).toHaveAttribute("alt", ADA_2027_HTN_DIABETES_ALT);
    expect(dialog.querySelector("img")).toHaveAttribute("src", ADA_2027_HTN_DIABETES_SRC);
  });

  it("scrolls the figure anchor into view when the hash is set", async () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    window.location.hash = `#${ADA_2027_HTN_DIABETES_ID}`;

    render(<HypertensionOverview />);

    await waitFor(() => {
      expect(scrollIntoView).toHaveBeenCalled();
    });
    expect(document.getElementById(ADA_2027_HTN_DIABETES_ID)).not.toBeNull();
  });

  it("shows the figure on the hypertension overview tab when the hash is set", () => {
    window.location.hash = `#${ADA_2027_HTN_DIABETES_ID}`;
    render(<HypertensionTab />);

    expect(screen.getByRole("img", { name: ADA_2027_HTN_DIABETES_ALT })).toBeInTheDocument();
    expect(document.getElementById(ADA_2027_HTN_DIABETES_ID)).not.toBeNull();
  });

  it("lists the figure once in the image catalog", () => {
    const matches = IMAGE_CATALOG.filter((img) => img.id === ADA_2027_HTN_DIABETES_ID);

    expect(matches).toHaveLength(1);
    expect(matches[0].src).toBe(ADA_2027_HTN_DIABETES_SRC);
    expect(matches[0].label).toBe(ADA_2027_HTN_DIABETES_GALLERY_LABEL);
    expect(matches[0].category).toBe("Hypertension");
    expect(matches[0].sourcePages).toEqual([
      { label: "Hypertension Overview", path: ADA_2027_HTN_DIABETES_OVERVIEW_PATH },
      { label: "Hypertension", path: ADA_2027_HTN_DIABETES_TAB_PATH },
    ]);
  });

  it("maps the figure to the hypertension targets section", () => {
    const placement = IMAGE_SECTION_MAP.find((entry) => entry.id === ADA_2027_HTN_DIABETES_ID);

    expect(placement).toBeDefined();
    expect(placement?.sections).toEqual(["Hypertension Overview · Target Blood Pressure Guidelines"]);
    expect(placement?.access).toBe("inline");
  });

  it("registers the figure in command-palette search", () => {
    const matches = SEARCH_ITEMS.filter((item) => item.id === ADA_2027_HTN_DIABETES_ID);

    expect(matches).toHaveLength(1);
    expect(matches[0].path).toBe(ADA_2027_HTN_DIABETES_SEARCH.path);
    expect(matches[0].label).toBe(ADA_2027_HTN_DIABETES_GALLERY_LABEL);
  });
});
