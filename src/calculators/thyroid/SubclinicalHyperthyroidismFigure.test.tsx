import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SEARCH_ITEMS } from "@/components/CommandPalette/CommandPalette";
import { rankClinicalTopics } from "@/components/GlobalMedSearch";
import { IMAGE_CATALOG } from "@/data/clinical-image-catalog";
import { IMAGE_SECTION_MAP } from "@/data/section-image-map";
import ImageGallery from "@/pages/ImageGallery";
import ThyroidCalculator from "./ThyroidCalculator";
import SubclinicalHyperthyroidismFigure from "./SubclinicalHyperthyroidismFigure";
import {
  SUBCLINICAL_HYPERTHYROIDISM_ALT,
  SUBCLINICAL_HYPERTHYROIDISM_GALLERY_LABEL,
  SUBCLINICAL_HYPERTHYROIDISM_HEADING,
  SUBCLINICAL_HYPERTHYROIDISM_ID,
  SUBCLINICAL_HYPERTHYROIDISM_IMAGE_BYTES,
  SUBCLINICAL_HYPERTHYROIDISM_IMAGE_PATH,
  SUBCLINICAL_HYPERTHYROIDISM_IMAGE_SHA256,
  SUBCLINICAL_HYPERTHYROIDISM_PATH,
  SUBCLINICAL_HYPERTHYROIDISM_SEARCH,
  SUBCLINICAL_HYPERTHYROIDISM_SRC,
} from "./subclinicalHyperthyroidism";

const originalScrollIntoView = Element.prototype.scrollIntoView;

afterEach(() => {
  window.location.hash = "";
  Element.prototype.scrollIntoView = originalScrollIntoView;
  vi.restoreAllMocks();
});

function renderPage() {
  return render(
    <MemoryRouter>
      <ThyroidCalculator />
    </MemoryRouter>,
  );
}

describe("subclinical hyperthyroidism figure", () => {
  it("keeps the committed JPEG byte-for-byte", () => {
    const buf = readFileSync(SUBCLINICAL_HYPERTHYROIDISM_IMAGE_PATH);
    expect(buf.byteLength).toBe(SUBCLINICAL_HYPERTHYROIDISM_IMAGE_BYTES);
    expect(createHash("sha256").update(buf).digest("hex")).toBe(SUBCLINICAL_HYPERTHYROIDISM_IMAGE_SHA256);
  });

  it("renders the zoomable chart under its heading with a stable anchor", () => {
    render(<SubclinicalHyperthyroidismFigure />);

    const section = document.getElementById(SUBCLINICAL_HYPERTHYROIDISM_ID);
    expect(section).not.toBeNull();
    expect(section).toHaveClass("scroll-mt-28");
    expect(section).toHaveClass("min-w-0");

    const heading = within(section as HTMLElement).getByRole("heading", {
      name: SUBCLINICAL_HYPERTHYROIDISM_HEADING,
    });
    const image = within(section as HTMLElement).getByRole("img", {
      name: SUBCLINICAL_HYPERTHYROIDISM_ALT,
    });
    expect(image).toHaveAttribute("src", SUBCLINICAL_HYPERTHYROIDISM_SRC);
    expect(image).toHaveClass("object-contain", "max-w-full", "w-full");
    expect(heading.compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(
      screen.getByRole("button", { name: `Zoom: ${SUBCLINICAL_HYPERTHYROIDISM_ALT}` }),
    ).toBeInTheDocument();
  });

  it("opens the image viewer and zooms in when the chart is tapped", () => {
    render(<SubclinicalHyperthyroidismFigure />);

    fireEvent.click(screen.getByRole("button", { name: `Zoom: ${SUBCLINICAL_HYPERTHYROIDISM_ALT}` }));

    const dialog = screen.getByRole("dialog");
    const enlarged = within(dialog).getByRole("img", { name: SUBCLINICAL_HYPERTHYROIDISM_ALT });
    expect(enlarged).toHaveAttribute("src", SUBCLINICAL_HYPERTHYROIDISM_SRC);
    expect(within(dialog).getByText("1.0×")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByTitle("Zoom in (+)"));
    expect(within(dialog).getByText("1.5×")).toBeInTheDocument();
  });

  it("opens the Reference tab and scrolls the anchor into view when the page opens on its hash", async () => {
    window.location.hash = `#${SUBCLINICAL_HYPERTHYROIDISM_ID}`;
    const scrolled: Element[] = [];
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this);
    };

    renderPage();

    await waitFor(() => {
      expect(document.getElementById(SUBCLINICAL_HYPERTHYROIDISM_ID)).not.toBeNull();
    });
    expect(screen.getByRole("button", { name: "Reference" })).toHaveAttribute("data-active", "true");
    await waitFor(() => {
      expect(scrolled.some((el) => el.id === SUBCLINICAL_HYPERTHYROIDISM_ID)).toBe(true);
    });
  });

  it("does not show the figure on the default calculator tab", () => {
    renderPage();
    expect(document.getElementById(SUBCLINICAL_HYPERTHYROIDISM_ID)).toBeNull();
  });

  it("places the figure on the thyroid Reference tab", () => {
    renderPage();
    fireEvent.click(screen.getByRole("button", { name: "Reference" }));

    const figure = document.getElementById(SUBCLINICAL_HYPERTHYROIDISM_ID);
    expect(figure).not.toBeNull();
    expect(
      within(figure as HTMLElement).getByRole("heading", { name: SUBCLINICAL_HYPERTHYROIDISM_HEADING }),
    ).toBeInTheDocument();
    expect(
      within(figure as HTMLElement).getByRole("img", { name: SUBCLINICAL_HYPERTHYROIDISM_ALT }),
    ).toHaveAttribute("src", SUBCLINICAL_HYPERTHYROIDISM_SRC);
    expect(screen.getByRole("heading", { name: "Pattern Interpretation" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Hyperthyroidism Algorithm" })).toBeInTheDocument();
  });

  it("lists the figure once in the image catalog and maps it to the thyroid calculator", () => {
    const matches = IMAGE_CATALOG.filter((img) => img.id === SUBCLINICAL_HYPERTHYROIDISM_ID);
    expect(matches).toHaveLength(1);
    expect(matches[0].src).toBe(SUBCLINICAL_HYPERTHYROIDISM_SRC);
    expect(matches[0].label).toBe(SUBCLINICAL_HYPERTHYROIDISM_GALLERY_LABEL);
    expect(matches[0].category).toBe("Thyroid");
    expect(matches[0].sourcePages).toEqual([
      { label: "Thyroid Calculator", path: SUBCLINICAL_HYPERTHYROIDISM_PATH },
    ]);

    const placement = IMAGE_SECTION_MAP.find((entry) => entry.id === SUBCLINICAL_HYPERTHYROIDISM_ID);
    expect(placement).toBeDefined();
    expect(placement?.sections).toEqual(["Thyroid Calculator"]);
    expect(placement?.access).toBe("inline");
  });

  it("indexes the chart in the image gallery, search, and command palette", () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[`/images?image=${SUBCLINICAL_HYPERTHYROIDISM_ID}`]}>
          <ImageGallery />
        </MemoryRouter>
      </HelmetProvider>,
    );

    const images = [...container.querySelectorAll("main img")].map((img) => img.getAttribute("src"));
    expect(images).toEqual([SUBCLINICAL_HYPERTHYROIDISM_SRC]);
    expect(container.textContent).toContain(SUBCLINICAL_HYPERTHYROIDISM_GALLERY_LABEL);
    expect(container.textContent).toContain("Thyroid");

    const hits = rankClinicalTopics(SUBCLINICAL_HYPERTHYROIDISM_HEADING);
    expect(hits[0]?.id).toBe(SUBCLINICAL_HYPERTHYROIDISM_SEARCH.id);
    expect(hits[0]?.path).toBe(SUBCLINICAL_HYPERTHYROIDISM_SEARCH.path);

    const palette = SEARCH_ITEMS.find((item) => item.id === SUBCLINICAL_HYPERTHYROIDISM_SEARCH.id);
    expect(palette?.path).toBe(SUBCLINICAL_HYPERTHYROIDISM_SEARCH.path);
    expect(palette?.label).toBe(SUBCLINICAL_HYPERTHYROIDISM_HEADING);
  });
});
