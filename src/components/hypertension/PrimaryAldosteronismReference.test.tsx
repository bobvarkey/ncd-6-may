import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SEARCH_ITEMS } from "@/components/CommandPalette/CommandPalette";
import { rankClinicalTopics } from "@/components/GlobalMedSearch";
import SecondaryHtnMiniApp from "@/components/hypertension/SecondaryHtnMiniApp";
import ImageGallery from "@/pages/ImageGallery";
import SecondaryHtnPage from "@/pages/hypertension/SecondaryHtnPage";
import PrimaryAldosteronismReference from "./PrimaryAldosteronismReference";
import {
  PRIMARY_ALDOSTERONISM_REFERENCE_ALT,
  PRIMARY_ALDOSTERONISM_REFERENCE_CAPTION,
  PRIMARY_ALDOSTERONISM_REFERENCE_HEADING,
  PRIMARY_ALDOSTERONISM_REFERENCE_ID,
  PRIMARY_ALDOSTERONISM_REFERENCE_SEARCH,
  PRIMARY_ALDOSTERONISM_REFERENCE_SRC,
} from "./primaryAldosteronismReference";

const originalScrollIntoView = Element.prototype.scrollIntoView;

afterEach(() => {
  window.location.hash = "";
  Element.prototype.scrollIntoView = originalScrollIntoView;
  vi.restoreAllMocks();
});

function renderPage() {
  return render(
    <MemoryRouter>
      <SecondaryHtnPage />
    </MemoryRouter>,
  );
}

describe("primary aldosteronism reference chart", () => {
  it("renders the zoomable chart under its heading with a stable anchor", () => {
    render(<PrimaryAldosteronismReference />);

    const section = document.getElementById(PRIMARY_ALDOSTERONISM_REFERENCE_ID);
    expect(section).not.toBeNull();
    expect(section).toHaveClass("scroll-mt-28");
    expect(section).toHaveClass("min-w-0");

    const heading = within(section as HTMLElement).getByRole("heading", {
      name: PRIMARY_ALDOSTERONISM_REFERENCE_HEADING,
    });
    const image = within(section as HTMLElement).getByRole("img", {
      name: PRIMARY_ALDOSTERONISM_REFERENCE_ALT,
    });
    expect(image).toHaveAttribute("src", PRIMARY_ALDOSTERONISM_REFERENCE_SRC);
    expect(image).toHaveClass("object-contain", "max-w-full", "w-full");
    expect(heading.compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(section as HTMLElement).getByText(PRIMARY_ALDOSTERONISM_REFERENCE_CAPTION)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: `Zoom: ${PRIMARY_ALDOSTERONISM_REFERENCE_ALT}` }),
    ).toBeInTheDocument();
  });

  it("opens the image viewer and zooms in when the chart is tapped", () => {
    render(<PrimaryAldosteronismReference />);

    fireEvent.click(screen.getByRole("button", { name: `Zoom: ${PRIMARY_ALDOSTERONISM_REFERENCE_ALT}` }));

    const dialog = screen.getByRole("dialog");
    const enlarged = within(dialog).getByRole("img", { name: PRIMARY_ALDOSTERONISM_REFERENCE_ALT });
    expect(enlarged).toHaveAttribute("src", PRIMARY_ALDOSTERONISM_REFERENCE_SRC);
    expect(within(dialog).getByText("1.0×")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByTitle("Zoom in (+)"));
    expect(within(dialog).getByText("1.5×")).toBeInTheDocument();
  });

  it("scrolls the anchor into view when the page opens on its hash", async () => {
    window.location.hash = `#${PRIMARY_ALDOSTERONISM_REFERENCE_ID}`;
    const scrolled: Element[] = [];
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this);
    };

    renderPage();

    await waitFor(() => {
      expect(scrolled.some((el) => el.id === PRIMARY_ALDOSTERONISM_REFERENCE_ID)).toBe(true);
    });
  });

  it("does not scroll the chart when a different hash is set", async () => {
    window.location.hash = "#reninoma";
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;

    renderPage();

    await waitFor(() => {
      expect(document.getElementById(PRIMARY_ALDOSTERONISM_REFERENCE_ID)).not.toBeNull();
    });
    expect(scroll).not.toHaveBeenCalled();
  });

  it("places the chart on the secondary HTN workup directly under Primary Aldosteronism", () => {
    renderPage();

    const chart = document.getElementById(PRIMARY_ALDOSTERONISM_REFERENCE_ID);
    expect(chart).not.toBeNull();
    const primaryAldosteronism = screen.getByText("Primary Aldosteronism");
    const reninoma = screen.getByRole("heading", { name: "Reninoma Workup Protocol" });
    expect(
      primaryAldosteronism.compareDocumentPosition(chart as HTMLElement) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(chart!.compareDocumentPosition(reninoma) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(
      within(chart as HTMLElement).getByRole("img", { name: PRIMARY_ALDOSTERONISM_REFERENCE_ALT }),
    ).toHaveAttribute("src", expect.stringContaining("primary-aldosteronism-reference"));
  });

  it("places the same chart on the secondary HTN mini app", () => {
    render(
      <MemoryRouter>
        <SecondaryHtnMiniApp />
      </MemoryRouter>,
    );

    const chart = document.getElementById(PRIMARY_ALDOSTERONISM_REFERENCE_ID);
    const primaryAldosteronism = screen.getByText("Primary Aldosteronism");
    const reninoma = screen.getByRole("heading", { name: "Reninoma Workup Protocol" });
    expect(chart).not.toBeNull();
    expect(
      primaryAldosteronism.compareDocumentPosition(chart as HTMLElement) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(chart!.compareDocumentPosition(reninoma) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("indexes the chart in the image gallery, search, and command palette", () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[`/images?image=${PRIMARY_ALDOSTERONISM_REFERENCE_ID}`]}>
          <ImageGallery />
        </MemoryRouter>
      </HelmetProvider>,
    );

    const images = [...container.querySelectorAll("main img")].map((img) => img.getAttribute("src"));
    expect(images).toEqual([PRIMARY_ALDOSTERONISM_REFERENCE_SRC]);
    expect(container.textContent).toContain("Primary Aldosteronism — Screening, ARR, Treatment and Monitoring");
    expect(container.textContent).toContain("Secondary HTN");

    const hits = rankClinicalTopics(PRIMARY_ALDOSTERONISM_REFERENCE_HEADING);
    expect(hits[0]?.id).toBe(PRIMARY_ALDOSTERONISM_REFERENCE_SEARCH.id);
    expect(hits[0]?.path).toBe(PRIMARY_ALDOSTERONISM_REFERENCE_SEARCH.path);

    const palette = SEARCH_ITEMS.find((item) => item.id === PRIMARY_ALDOSTERONISM_REFERENCE_SEARCH.id);
    expect(palette?.path).toBe(PRIMARY_ALDOSTERONISM_REFERENCE_SEARCH.path);
    expect(palette?.label).toBe(PRIMARY_ALDOSTERONISM_REFERENCE_HEADING);
  });
});
