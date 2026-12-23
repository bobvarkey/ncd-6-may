import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SEARCH_ITEMS } from "@/components/CommandPalette/CommandPalette";
import { GlobalMedSearch, rankClinicalTopics } from "@/components/GlobalMedSearch";
import { resolveImage } from "@/data/clinical-image-catalog";
import Anemia from "@/pages/Anemia";
import ImageGallery from "@/pages/ImageGallery";
import Erythrocytosis from "./Erythrocytosis";
import Sglt2SynergisticErythrocytosis from "./Sglt2SynergisticErythrocytosis";
import { SGLT2_ERYTHROCYTOSIS_ID } from "./sglt2Erythrocytosis";
import {
  SGLT2_SYNERGISTIC_CORE_HEADING,
  SGLT2_SYNERGISTIC_CORE_STEPS,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ALT,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_GALLERY_LABEL,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_HEADING,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_HOVER,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_IMAGE_PATH,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_IMAGE_SHA256,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SEARCH,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SRC,
  SGLT2_SYNERGISTIC_OSA_HEADING,
  SGLT2_SYNERGISTIC_OSA_POINTS,
  SGLT2_SYNERGISTIC_SMOKING_HEADING,
  SGLT2_SYNERGISTIC_SMOKING_POINTS,
  SGLT2_SYNERGISTIC_TRT_HEADING,
  SGLT2_SYNERGISTIC_TRT_POINTS,
  SGLT2_SYNERGISTIC_WORKUP_HEADING,
  SGLT2_SYNERGISTIC_WORKUP_STEPS,
} from "./sglt2SynergisticErythrocytosis";

const originalScrollIntoView = Element.prototype.scrollIntoView;
const STRAY_PROMPT_LINE = "Clean medical badge or icon to clinical hematology & cardiology reference";

afterEach(() => {
  window.location.hash = "";
  Element.prototype.scrollIntoView = originalScrollIntoView;
  vi.restoreAllMocks();
});

function LocationProbe() {
  const location = useLocation();
  return <div data-testid="location">{`${location.pathname}${location.search}${location.hash}`}</div>;
}

describe("SGLT2 synergistic erythrocytosis", () => {
  it("keeps the committed JPEG byte-for-byte", () => {
    const buf = readFileSync(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_IMAGE_PATH);
    expect(buf.byteLength).toBe(217777);
    expect(createHash("sha256").update(buf).digest("hex")).toBe(
      SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_IMAGE_SHA256,
    );
  });

  it("renders the title, zoomable chart, stable anchor, and transcribed text", () => {
    render(<Sglt2SynergisticErythrocytosis />);

    const section = document.getElementById(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID);
    expect(section).not.toBeNull();
    expect(section).toHaveClass("scroll-mt-32");
    expect(section).toHaveClass("min-w-0");

    const heading = within(section as HTMLElement).getByRole("heading", {
      name: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_HEADING,
    });
    const image = within(section as HTMLElement).getByRole("img", {
      name: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ALT,
    });
    expect(image).toHaveAttribute("src", SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SRC);
    expect(image).toHaveClass("object-contain", "max-w-full", "w-full");
    expect(heading.compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(section as HTMLElement).queryByText("Tap to enlarge.")).toBeNull();
    expect(screen.queryByText(STRAY_PROMPT_LINE)).toBeNull();
    expect(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ALT).not.toContain(STRAY_PROMPT_LINE);
    expect(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ALT.length).toBeLessThan(220);
    expect(
      screen.getByRole("button", { name: `Zoom: ${SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ALT}` }),
    ).toBeInTheDocument();

    const transcript = document.getElementById(`${SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID}-transcript`);
    expect(transcript).not.toBeNull();
    expect(transcript).toHaveClass("sr-only");
    expect(transcript).toHaveTextContent(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_HOVER);
    expect(transcript).toHaveTextContent(SGLT2_SYNERGISTIC_CORE_HEADING);
    for (const step of SGLT2_SYNERGISTIC_CORE_STEPS) {
      expect(transcript).toHaveTextContent(step);
    }
    expect(transcript).toHaveTextContent(SGLT2_SYNERGISTIC_TRT_HEADING);
    for (const point of SGLT2_SYNERGISTIC_TRT_POINTS) {
      expect(transcript).toHaveTextContent(point);
    }
    expect(transcript).toHaveTextContent(SGLT2_SYNERGISTIC_OSA_HEADING);
    for (const point of SGLT2_SYNERGISTIC_OSA_POINTS) {
      expect(transcript).toHaveTextContent(point);
    }
    expect(transcript).toHaveTextContent(SGLT2_SYNERGISTIC_SMOKING_HEADING);
    for (const point of SGLT2_SYNERGISTIC_SMOKING_POINTS) {
      expect(transcript).toHaveTextContent(point);
    }
    expect(transcript).toHaveTextContent(SGLT2_SYNERGISTIC_WORKUP_HEADING);
    for (const step of SGLT2_SYNERGISTIC_WORKUP_STEPS) {
      expect(transcript).toHaveTextContent(step.title);
      expect(transcript).toHaveTextContent(step.detail);
    }
    expect(transcript).not.toHaveTextContent(STRAY_PROMPT_LINE);
  });

  it("opens the image viewer and zooms in when the chart is tapped", () => {
    render(<Sglt2SynergisticErythrocytosis />);

    fireEvent.click(screen.getByRole("button", { name: `Zoom: ${SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ALT}` }));

    const dialog = screen.getByRole("dialog");
    const enlarged = within(dialog).getByRole("img", { name: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ALT });
    expect(enlarged).toHaveAttribute("src", SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SRC);
    expect(within(dialog).getByText("1.0×")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByTitle("Zoom in (+)"));
    expect(within(dialog).getByText("1.5×")).toBeInTheDocument();
  });

  it("places the chart directly after the existing SGLT2 inhibitor erythrocytosis chart", () => {
    render(<Erythrocytosis />);

    const existing = document.getElementById(SGLT2_ERYTHROCYTOSIS_ID);
    const chart = document.getElementById(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID);
    const management = screen.getByRole("heading", { name: "6. Management & Key Points in PV" });
    expect(existing).not.toBeNull();
    expect(chart).not.toBeNull();
    expect(existing!.compareDocumentPosition(chart as HTMLElement) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(chart!.compareDocumentPosition(management) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByRole("img", { name: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ALT })).toHaveAttribute(
      "src",
      SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SRC,
    );
  });

  it("links the chart from the erythrocytosis section image hyperlinks", () => {
    render(
      <MemoryRouter initialEntries={["/anemia?tab=erythrocytosis"]}>
        <Anemia />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("link", { name: /Synergistic Erythrocytosis: SGLT2 Inhibitors & Concurrent Risk Factors/i }),
    ).toHaveAttribute("href", `#${SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID}`);
  });

  it("scrolls the anchor into view when the page opens on its hash", async () => {
    window.location.hash = `#${SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID}`;
    const scrolled: Element[] = [];
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this);
    };

    render(
      <MemoryRouter
        initialEntries={[`/anemia?tab=erythrocytosis#${SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID}`]}
      >
        <Anemia />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(scrolled.some((el) => el.id === SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID)).toBe(true);
    });
  });

  it("does not scroll the chart when a different hash is set", async () => {
    window.location.hash = "#sglt2-erythrocytosis";
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;

    render(<Sglt2SynergisticErythrocytosis />);

    await waitFor(() => {
      expect(document.getElementById(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID)).not.toBeNull();
    });
    expect(scroll).not.toHaveBeenCalled();
  });

  it("auto-switches to the Erythrocytosis / PV tab on hash navigation", async () => {
    render(
      <MemoryRouter initialEntries={[`/anemia#${SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID}`]}>
        <Anemia />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(document.getElementById(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID)).not.toBeNull();
    });
    expect(screen.getByRole("link", { name: "Erythrocytosis / PV" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Anemia Evaluator" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("heading", { name: SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_HEADING })).toBeInTheDocument();
  });

  it("indexes the chart in the image gallery, catalog, search, and command palette", () => {
    const catalog = resolveImage(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID);
    expect(catalog?.src).toBe(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SRC);
    expect(catalog?.label).toBe(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_GALLERY_LABEL);
    expect(catalog?.sourcePages[0]?.path).toBe(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SEARCH.path);

    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[`/images?image=${SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID}`]}>
          <ImageGallery />
        </MemoryRouter>
      </HelmetProvider>,
    );

    const images = [...container.querySelectorAll("main img")].map((img) => img.getAttribute("src"));
    expect(images).toEqual([SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SRC]);
    expect(container.textContent).toContain(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_GALLERY_LABEL);
    expect(container.textContent).toContain("Erythrocytosis / PV");

    for (const term of ["synergistic erythrocytosis", "sglt2 synergistic erythrocytosis", "sglt2 trt erythrocytosis"]) {
      const hits = rankClinicalTopics(term);
      expect(hits[0]?.id, term).toBe(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SEARCH.id);
      expect(hits[0]?.path, term).toBe(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SEARCH.path);
    }

    const palette = SEARCH_ITEMS.find((item) => item.id === SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SEARCH.id);
    expect(palette?.path).toBe(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SEARCH.path);
    expect(palette?.label).toBe(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_HEADING);
  });

  it("opens the erythrocytosis anchor from app search", () => {
    render(
      <MemoryRouter initialEntries={["/home"]}>
        <GlobalMedSearch />
        <Routes>
          <Route path="*" element={<LocationProbe />} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole("textbox", { name: "Search medications" }), {
      target: { value: "synergistic erythrocytosis" },
    });

    const result = screen.getByRole("link", {
      name: /Synergistic Erythrocytosis: SGLT2 Inhibitors & Concurrent Risk Factors/i,
    });
    fireEvent.click(result);
    expect(screen.getByTestId("location")).toHaveTextContent(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SEARCH.path);
  });
});
