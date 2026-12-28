import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { SEARCH_ITEMS } from "@/components/CommandPalette/CommandPalette";
import { GlobalMedSearch, rankClinicalTopics } from "@/components/GlobalMedSearch";
import { TabNavigation } from "@/components/TabNavigation";
import { resolveImage } from "@/data/clinical-image-catalog";
import Anemia from "@/pages/Anemia";
import ImageGallery from "@/pages/ImageGallery";
import HyperferritinemiaApproach from "./HyperferritinemiaApproach";
import IronCalculatorTabs from "./IronCalculatorTabs";
import {
  HYPERFERRITINEMIA_APPROACH_ALT,
  HYPERFERRITINEMIA_APPROACH_GALLERY_LABEL,
  HYPERFERRITINEMIA_APPROACH_HEADING,
  HYPERFERRITINEMIA_APPROACH_HOVER,
  HYPERFERRITINEMIA_APPROACH_ID,
  HYPERFERRITINEMIA_APPROACH_IMAGE_PATH,
  HYPERFERRITINEMIA_APPROACH_IMAGE_SHA256,
  HYPERFERRITINEMIA_APPROACH_IMAGE_TITLE,
  HYPERFERRITINEMIA_APPROACH_SEARCH,
  HYPERFERRITINEMIA_APPROACH_SRC,
  HYPERFERRITINEMIA_ELEVATED_TSAT_HEADING,
  HYPERFERRITINEMIA_ELEVATED_TSAT_POINTS,
  HYPERFERRITINEMIA_PEARL_HEADING,
  HYPERFERRITINEMIA_PEARL_POINTS,
  HYPERFERRITINEMIA_STEP1_HEADING,
  HYPERFERRITINEMIA_STEP1_POINTS,
  HYPERFERRITINEMIA_STEP2_HEADING,
  HYPERFERRITINEMIA_STEP3_HEADING,
  HYPERFERRITINEMIA_STEP3_LEAD,
  HYPERFERRITINEMIA_STEP3_POINTS,
  HYPERFERRITINEMIA_TSAT_UNDER_45_CAUSES,
  HYPERFERRITINEMIA_TSAT_UNDER_45_HEADING,
  HYPERFERRITINEMIA_TSAT_UNDER_45_LEAD,
} from "./hyperferritinemiaApproach";

const originalScrollIntoView = Element.prototype.scrollIntoView;

beforeAll(() => {
  class ResizeObserverMock {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", ResizeObserverMock);
});

afterEach(() => {
  window.location.hash = "";
  Element.prototype.scrollIntoView = originalScrollIntoView;
  vi.restoreAllMocks();
});

function LocationProbe() {
  const location = useLocation();
  return <div data-testid="location">{`${location.pathname}${location.search}${location.hash}`}</div>;
}

describe("Hyperferritinemia approach chart", () => {
  it("keeps the committed JPEG byte-for-byte", () => {
    const buf = readFileSync(HYPERFERRITINEMIA_APPROACH_IMAGE_PATH);
    expect(buf.byteLength).toBe(344668);
    expect(createHash("sha256").update(buf).digest("hex")).toBe(
      HYPERFERRITINEMIA_APPROACH_IMAGE_SHA256,
    );
  });

  it("renders the title, zoomable chart, stable anchor, and transcribed text", () => {
    render(<HyperferritinemiaApproach />);

    const section = document.getElementById(HYPERFERRITINEMIA_APPROACH_ID);
    expect(section).not.toBeNull();
    expect(section).toHaveClass("scroll-mt-32");
    expect(section).toHaveClass("min-w-0");

    const heading = within(section as HTMLElement).getByRole("heading", {
      name: HYPERFERRITINEMIA_APPROACH_HEADING,
    });
    const image = within(section as HTMLElement).getByRole("img", {
      name: HYPERFERRITINEMIA_APPROACH_ALT,
    });
    expect(image).toHaveAttribute("src", HYPERFERRITINEMIA_APPROACH_SRC);
    expect(image).toHaveClass("object-contain", "max-w-full", "w-full");
    expect(heading.compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(section as HTMLElement).queryByText("Tap to enlarge.")).toBeNull();
    expect(HYPERFERRITINEMIA_APPROACH_ALT.length).toBeLessThan(220);
    expect(
      screen.getByRole("button", { name: `Zoom: ${HYPERFERRITINEMIA_APPROACH_ALT}` }),
    ).toBeInTheDocument();

    const transcript = document.getElementById(`${HYPERFERRITINEMIA_APPROACH_ID}-transcript`);
    expect(transcript).not.toBeNull();
    expect(transcript).toHaveClass("sr-only");
    expect(transcript).toHaveTextContent(HYPERFERRITINEMIA_APPROACH_IMAGE_TITLE);
    expect(transcript).toHaveTextContent(HYPERFERRITINEMIA_STEP1_HEADING);
    for (const point of HYPERFERRITINEMIA_STEP1_POINTS) {
      expect(transcript).toHaveTextContent(point);
    }
    expect(transcript).toHaveTextContent(HYPERFERRITINEMIA_STEP2_HEADING);
    expect(transcript).toHaveTextContent(HYPERFERRITINEMIA_ELEVATED_TSAT_HEADING);
    for (const point of HYPERFERRITINEMIA_ELEVATED_TSAT_POINTS) {
      expect(transcript).toHaveTextContent(point);
    }
    expect(transcript).toHaveTextContent(HYPERFERRITINEMIA_TSAT_UNDER_45_HEADING);
    expect(transcript).toHaveTextContent(HYPERFERRITINEMIA_TSAT_UNDER_45_LEAD);
    for (const cause of HYPERFERRITINEMIA_TSAT_UNDER_45_CAUSES) {
      expect(transcript).toHaveTextContent(cause);
    }
    expect(transcript).toHaveTextContent(HYPERFERRITINEMIA_STEP3_HEADING);
    expect(transcript).toHaveTextContent(HYPERFERRITINEMIA_STEP3_LEAD);
    for (const point of HYPERFERRITINEMIA_STEP3_POINTS) {
      expect(transcript).toHaveTextContent(point);
    }
    expect(transcript).toHaveTextContent(HYPERFERRITINEMIA_PEARL_HEADING);
    for (const point of HYPERFERRITINEMIA_PEARL_POINTS) {
      expect(transcript).toHaveTextContent(point);
    }
    expect(transcript).toHaveTextContent(">45% in females");
    expect(transcript).toHaveTextContent(">50% in males (EASL)");
    expect(transcript).not.toHaveTextContent("45–50%");
    expect(transcript).not.toHaveTextContent("45-50%");
  });

  it("opens the image viewer and zooms in when the chart is tapped", () => {
    render(<HyperferritinemiaApproach />);

    fireEvent.click(screen.getByRole("button", { name: `Zoom: ${HYPERFERRITINEMIA_APPROACH_ALT}` }));

    const dialog = screen.getByRole("dialog");
    const enlarged = within(dialog).getByRole("img", { name: HYPERFERRITINEMIA_APPROACH_ALT });
    expect(enlarged).toHaveAttribute("src", HYPERFERRITINEMIA_APPROACH_SRC);
    expect(within(dialog).getByText("1.0×")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByTitle("Zoom in (+)"));
    expect(within(dialog).getByText("1.5×")).toBeInTheDocument();
  });

  it("places the chart directly after the iron studies calculator", () => {
    render(<IronCalculatorTabs />);

    const ironStudies = screen.getByRole("heading", { name: "Iron Studies" });
    const chart = document.getElementById(HYPERFERRITINEMIA_APPROACH_ID);
    expect(chart).not.toBeNull();
    expect(ironStudies.compareDocumentPosition(chart as HTMLElement) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByRole("img", { name: HYPERFERRITINEMIA_APPROACH_ALT })).toHaveAttribute(
      "src",
      HYPERFERRITINEMIA_APPROACH_SRC,
    );
  });

  it("links the chart from the iron section image hyperlinks", () => {
    render(
      <MemoryRouter initialEntries={["/anemia?tab=iron"]}>
        <Anemia />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("link", { name: /Approach to Hyperferritinemia/i }),
    ).toHaveAttribute("href", `#${HYPERFERRITINEMIA_APPROACH_ID}`);
  });

  it("scrolls the anchor into view when the page opens on its hash", async () => {
    window.location.hash = `#${HYPERFERRITINEMIA_APPROACH_ID}`;
    const scrolled: Element[] = [];
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this);
    };

    render(
      <MemoryRouter
        initialEntries={[`/anemia?tab=iron#${HYPERFERRITINEMIA_APPROACH_ID}`]}
      >
        <Anemia />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(scrolled.some((el) => el.id === HYPERFERRITINEMIA_APPROACH_ID)).toBe(true);
    });
  });

  it("does not scroll the chart when a different hash is set", async () => {
    window.location.hash = "#ganzoni";
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;

    render(<HyperferritinemiaApproach />);

    await waitFor(() => {
      expect(document.getElementById(HYPERFERRITINEMIA_APPROACH_ID)).not.toBeNull();
    });
    expect(scroll).not.toHaveBeenCalled();
  });

  it("auto-switches to the Iron Calculator tab on hash navigation", async () => {
    render(
      <MemoryRouter initialEntries={[`/anemia#${HYPERFERRITINEMIA_APPROACH_ID}`]}>
        <Anemia />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(document.getElementById(HYPERFERRITINEMIA_APPROACH_ID)).not.toBeNull();
    });
    expect(screen.getByRole("link", { name: "Iron Calculator" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Anemia Evaluator" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("heading", { name: HYPERFERRITINEMIA_APPROACH_HEADING })).toBeInTheDocument();
  });

  it("marks Iron Parameters current in the Blood sidebar on the chart hash", () => {
    render(
      <MemoryRouter initialEntries={[`/anemia#${HYPERFERRITINEMIA_APPROACH_ID}`]}>
        <TabNavigation />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: /iron parameters/i })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: /anemia evaluator/i })).not.toHaveAttribute("aria-current");
  });

  it("indexes the chart in the image gallery, catalog, search, and command palette", () => {
    const catalog = resolveImage(HYPERFERRITINEMIA_APPROACH_ID);
    expect(catalog?.src).toBe(HYPERFERRITINEMIA_APPROACH_SRC);
    expect(catalog?.label).toBe(HYPERFERRITINEMIA_APPROACH_GALLERY_LABEL);
    expect(catalog?.sourcePages[0]?.path).toBe(HYPERFERRITINEMIA_APPROACH_SEARCH.path);

    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[`/images?image=${HYPERFERRITINEMIA_APPROACH_ID}`]}>
          <ImageGallery />
        </MemoryRouter>
      </HelmetProvider>,
    );

    const images = [...container.querySelectorAll("main img")].map((img) => img.getAttribute("src"));
    expect(images).toEqual([HYPERFERRITINEMIA_APPROACH_SRC]);
    expect(container.textContent).toContain(HYPERFERRITINEMIA_APPROACH_GALLERY_LABEL);
    expect(container.textContent).toContain("Iron Calculator");

    for (const term of ["hyperferritinemia", "approach to hyperferritinemia", "high ferritin evaluation"]) {
      const hits = rankClinicalTopics(term);
      expect(hits[0]?.id, term).toBe(HYPERFERRITINEMIA_APPROACH_SEARCH.id);
      expect(hits[0]?.path, term).toBe(HYPERFERRITINEMIA_APPROACH_SEARCH.path);
    }

    const palette = SEARCH_ITEMS.find((item) => item.id === HYPERFERRITINEMIA_APPROACH_SEARCH.id);
    expect(palette?.path).toBe(HYPERFERRITINEMIA_APPROACH_SEARCH.path);
    expect(palette?.label).toBe(HYPERFERRITINEMIA_APPROACH_SEARCH.label);
  });

  it("opens the iron-tab anchor from app search", () => {
    render(
      <MemoryRouter initialEntries={["/home"]}>
        <GlobalMedSearch />
        <Routes>
          <Route path="*" element={<LocationProbe />} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole("textbox", { name: "Search medications" }), {
      target: { value: "hyperferritinemia" },
    });

    const result = screen.getByRole("link", {
      name: /Approach to Hyperferritinemia/i,
    });
    fireEvent.click(result);
    expect(screen.getByTestId("location")).toHaveTextContent(HYPERFERRITINEMIA_APPROACH_SEARCH.path);
  });

  it("keeps the hover explanation on the chart heading", () => {
    render(<HyperferritinemiaApproach />);
    expect(HYPERFERRITINEMIA_APPROACH_HOVER).toContain("does NOT automatically mean iron overload");
  });
});
