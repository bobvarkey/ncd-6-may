import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SEARCH_ITEMS } from "@/components/CommandPalette/CommandPalette";
import { rankClinicalTopics } from "@/components/GlobalMedSearch";
import BladderUrology from "@/pages/BladderUrology";
import ImageGallery from "@/pages/ImageGallery";
import BladderPharmacologyReference from "./BladderPharmacologyReference";
import {
  BLADDER_PHARMACOLOGY_REFERENCE_ALT,
  BLADDER_PHARMACOLOGY_REFERENCE_CAPTION,
  BLADDER_PHARMACOLOGY_REFERENCE_GALLERY_LABEL,
  BLADDER_PHARMACOLOGY_REFERENCE_HEADING,
  BLADDER_PHARMACOLOGY_REFERENCE_ID,
  BLADDER_PHARMACOLOGY_REFERENCE_SEARCH,
  BLADDER_PHARMACOLOGY_REFERENCE_SRC,
} from "./bladderPharmacologyReference";

const originalScrollIntoView = Element.prototype.scrollIntoView;

afterEach(() => {
  window.location.hash = "";
  Element.prototype.scrollIntoView = originalScrollIntoView;
  vi.restoreAllMocks();
});

function renderPage() {
  return render(
    <MemoryRouter>
      <BladderUrology />
    </MemoryRouter>,
  );
}

describe("bladder pharmacology reference chart", () => {
  it("renders the zoomable chart under its heading with a stable anchor", () => {
    render(<BladderPharmacologyReference />);

    const section = document.getElementById(BLADDER_PHARMACOLOGY_REFERENCE_ID);
    expect(section).not.toBeNull();
    expect(section).toHaveClass("scroll-mt-28");
    expect(section).toHaveClass("min-w-0");

    const heading = within(section as HTMLElement).getByRole("heading", {
      name: BLADDER_PHARMACOLOGY_REFERENCE_HEADING,
    });
    const image = within(section as HTMLElement).getByRole("img", {
      name: BLADDER_PHARMACOLOGY_REFERENCE_ALT,
    });
    expect(image).toHaveAttribute("src", BLADDER_PHARMACOLOGY_REFERENCE_SRC);
    expect(image).toHaveClass("object-contain", "max-w-full", "w-full");
    expect(heading.compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(section as HTMLElement).getByText(BLADDER_PHARMACOLOGY_REFERENCE_CAPTION)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: `Zoom: ${BLADDER_PHARMACOLOGY_REFERENCE_ALT}` }),
    ).toBeInTheDocument();
  });

  it("opens the image viewer and zooms in when the chart is tapped", () => {
    render(<BladderPharmacologyReference />);

    fireEvent.click(screen.getByRole("button", { name: `Zoom: ${BLADDER_PHARMACOLOGY_REFERENCE_ALT}` }));

    const dialog = screen.getByRole("dialog");
    const enlarged = within(dialog).getByRole("img", { name: BLADDER_PHARMACOLOGY_REFERENCE_ALT });
    expect(enlarged).toHaveAttribute("src", BLADDER_PHARMACOLOGY_REFERENCE_SRC);
    expect(within(dialog).getByText("1.0×")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByTitle("Zoom in (+)"));
    expect(within(dialog).getByText("1.5×")).toBeInTheDocument();
  });

  it("opens the dosages tab and scrolls the anchor into view when the page opens on its hash", async () => {
    window.location.hash = `#${BLADDER_PHARMACOLOGY_REFERENCE_ID}`;
    const scrolled: Element[] = [];
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this);
    };

    renderPage();

    await waitFor(() => {
      expect(document.getElementById(BLADDER_PHARMACOLOGY_REFERENCE_ID)).not.toBeNull();
    });
    expect(screen.getByRole("button", { name: "Bladder/Urology Dosages" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await waitFor(() => {
      expect(scrolled.some((el) => el.id === BLADDER_PHARMACOLOGY_REFERENCE_ID)).toBe(true);
    });
  });

  it("does not scroll the chart when a different hash is set", async () => {
    window.location.hash = "#unrelated";
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;

    renderPage();
    fireEvent.click(screen.getByRole("button", { name: "Bladder/Urology Dosages" }));

    await waitFor(() => {
      expect(document.getElementById(BLADDER_PHARMACOLOGY_REFERENCE_ID)).not.toBeNull();
    });
    expect(scroll).not.toHaveBeenCalled();
  });

  it("places the chart at the top of the Bladder/Urology Dosages tab", () => {
    renderPage();
    fireEvent.click(screen.getByRole("button", { name: "Bladder/Urology Dosages" }));

    const chart = document.getElementById(BLADDER_PHARMACOLOGY_REFERENCE_ID);
    const dosingIntro = screen.getByText(/For adults, typical oral dosing is:/);
    const existingChart = screen.getByRole("img", {
      name: /Bladder pharmacology infographic: improve storage/,
    });
    expect(chart).not.toBeNull();
    expect(chart!.compareDocumentPosition(dosingIntro) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(dosingIntro.compareDocumentPosition(existingChart) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(
      within(chart as HTMLElement).getByRole("img", { name: BLADDER_PHARMACOLOGY_REFERENCE_ALT }),
    ).toHaveAttribute("src", expect.stringContaining("bladder-pharmacology"));
  });

  it("indexes the chart in the image gallery, search, and command palette", () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[`/images?image=${BLADDER_PHARMACOLOGY_REFERENCE_ID}`]}>
          <ImageGallery />
        </MemoryRouter>
      </HelmetProvider>,
    );

    const images = [...container.querySelectorAll("main img")].map((img) => img.getAttribute("src"));
    expect(images).toEqual([BLADDER_PHARMACOLOGY_REFERENCE_SRC]);
    expect(container.textContent).toContain(BLADDER_PHARMACOLOGY_REFERENCE_GALLERY_LABEL);
    expect(container.textContent).toContain("Bladder & Urology");

    const hits = rankClinicalTopics(BLADDER_PHARMACOLOGY_REFERENCE_HEADING);
    expect(hits[0]?.id).toBe(BLADDER_PHARMACOLOGY_REFERENCE_SEARCH.id);
    expect(hits[0]?.path).toBe(BLADDER_PHARMACOLOGY_REFERENCE_SEARCH.path);

    const palette = SEARCH_ITEMS.find((item) => item.id === BLADDER_PHARMACOLOGY_REFERENCE_SEARCH.id);
    expect(palette?.path).toBe(BLADDER_PHARMACOLOGY_REFERENCE_SEARCH.path);
    expect(palette?.label).toBe(BLADDER_PHARMACOLOGY_REFERENCE_HEADING);
  });

  it("links the chart from the Bladder & Urology section to its inline anchor", () => {
    renderPage();

    expect(
      screen.getByRole("link", { name: BLADDER_PHARMACOLOGY_REFERENCE_GALLERY_LABEL }),
    ).toHaveAttribute("href", `#${BLADDER_PHARMACOLOGY_REFERENCE_ID}`);
  });
});
