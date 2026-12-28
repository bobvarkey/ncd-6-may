import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SEARCH_ITEMS } from "@/components/CommandPalette/CommandPalette";
import { rankClinicalTopics } from "@/components/GlobalMedSearch";
import AdultVaccinations from "@/pages/AdultVaccinations";
import ImageGallery from "@/pages/ImageGallery";
import VaccinesBeforeBiologicReference from "./VaccinesBeforeBiologicReference";
import {
  VACCINES_BEFORE_BIOLOGIC_ALT,
  VACCINES_BEFORE_BIOLOGIC_GALLERY_LABEL,
  VACCINES_BEFORE_BIOLOGIC_HEADING,
  VACCINES_BEFORE_BIOLOGIC_ID,
  VACCINES_BEFORE_BIOLOGIC_SEARCH,
  VACCINES_BEFORE_BIOLOGIC_SRC,
} from "./vaccinesBeforeBiologicReference";

const originalScrollIntoView = Element.prototype.scrollIntoView;

afterEach(() => {
  window.location.hash = "";
  Element.prototype.scrollIntoView = originalScrollIntoView;
  vi.restoreAllMocks();
});

function renderPage() {
  return render(
    <MemoryRouter>
      <AdultVaccinations />
    </MemoryRouter>,
  );
}

describe("vaccines before a biologic reference chart", () => {
  it("renders the zoomable chart under its heading with a stable anchor", () => {
    render(<VaccinesBeforeBiologicReference />);

    const section = document.getElementById(VACCINES_BEFORE_BIOLOGIC_ID);
    expect(section).not.toBeNull();
    expect(section).toHaveClass("scroll-mt-28");
    expect(section).toHaveClass("min-w-0");

    const heading = within(section as HTMLElement).getByRole("heading", {
      name: VACCINES_BEFORE_BIOLOGIC_HEADING,
    });
    const image = within(section as HTMLElement).getByRole("img", {
      name: VACCINES_BEFORE_BIOLOGIC_ALT,
    });
    expect(image).toHaveAttribute("src", VACCINES_BEFORE_BIOLOGIC_SRC);
    expect(image).toHaveClass("object-contain", "max-w-full", "w-full");
    expect(heading.compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(
      screen.getByRole("button", { name: `Zoom: ${VACCINES_BEFORE_BIOLOGIC_ALT}` }),
    ).toBeInTheDocument();
  });

  it("opens the image viewer and zooms in when the chart is tapped", () => {
    render(<VaccinesBeforeBiologicReference />);

    fireEvent.click(screen.getByRole("button", { name: `Zoom: ${VACCINES_BEFORE_BIOLOGIC_ALT}` }));

    const dialog = screen.getByRole("dialog");
    const enlarged = within(dialog).getByRole("img", { name: VACCINES_BEFORE_BIOLOGIC_ALT });
    expect(enlarged).toHaveAttribute("src", VACCINES_BEFORE_BIOLOGIC_SRC);
    expect(within(dialog).getByText("1.0×")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByTitle("Zoom in (+)"));
    expect(within(dialog).getByText("1.5×")).toBeInTheDocument();
  });

  it("scrolls the anchor into view when the page opens on its hash", async () => {
    window.location.hash = `#${VACCINES_BEFORE_BIOLOGIC_ID}`;
    const scrolled: Element[] = [];
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this);
    };

    renderPage();

    await waitFor(() => {
      expect(scrolled.some((el) => el.id === VACCINES_BEFORE_BIOLOGIC_ID)).toBe(true);
    });
  });

  it("does not scroll the chart when a different hash is set", async () => {
    window.location.hash = "#unrelated";
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;

    renderPage();

    await waitFor(() => {
      expect(document.getElementById(VACCINES_BEFORE_BIOLOGIC_ID)).not.toBeNull();
    });
    expect(scroll).not.toHaveBeenCalled();
  });

  it("places the chart on the adult vaccinations page after the live vs inactivated chart", () => {
    renderPage();

    const liveVsInactivated = screen.getByText("Live vs Inactivated Vaccines — Before Immunosuppressive Therapy");
    const chart = document.getElementById(VACCINES_BEFORE_BIOLOGIC_ID);
    const clinicalContext = screen.getByText("Clinical Context");
    expect(chart).not.toBeNull();
    expect(
      liveVsInactivated.compareDocumentPosition(chart as HTMLElement) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(chart!.compareDocumentPosition(clinicalContext) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(
      within(chart as HTMLElement).getByRole("img", { name: VACCINES_BEFORE_BIOLOGIC_ALT }),
    ).toHaveAttribute("src", expect.stringContaining("vaccines-before-biologic"));
    expect(
      screen.getByRole("link", { name: VACCINES_BEFORE_BIOLOGIC_GALLERY_LABEL }),
    ).toHaveAttribute("href", `#${VACCINES_BEFORE_BIOLOGIC_ID}`);
  });

  it("indexes the chart in the image gallery, search, and command palette", () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[`/images?image=${VACCINES_BEFORE_BIOLOGIC_ID}`]}>
          <ImageGallery />
        </MemoryRouter>
      </HelmetProvider>,
    );

    const images = [...container.querySelectorAll("main img")].map((img) => img.getAttribute("src"));
    expect(images).toEqual([VACCINES_BEFORE_BIOLOGIC_SRC]);
    expect(container.textContent).toContain(VACCINES_BEFORE_BIOLOGIC_GALLERY_LABEL);
    expect(container.textContent).toContain("Adult Vaccinations");

    const hits = rankClinicalTopics(VACCINES_BEFORE_BIOLOGIC_HEADING);
    expect(hits[0]?.id).toBe(VACCINES_BEFORE_BIOLOGIC_SEARCH.id);
    expect(hits[0]?.path).toBe(VACCINES_BEFORE_BIOLOGIC_SEARCH.path);

    const palette = SEARCH_ITEMS.find((item) => item.id === VACCINES_BEFORE_BIOLOGIC_SEARCH.id);
    expect(palette?.path).toBe(VACCINES_BEFORE_BIOLOGIC_SEARCH.path);
    expect(palette?.label).toBe(VACCINES_BEFORE_BIOLOGIC_HEADING);
  });
});
