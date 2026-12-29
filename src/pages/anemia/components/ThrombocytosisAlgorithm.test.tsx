import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SEARCH_ITEMS } from "@/components/CommandPalette/CommandPalette";
import { GlobalMedSearch, rankClinicalTopics } from "@/components/GlobalMedSearch";
import { TabNavigation } from "@/components/TabNavigation";
import { resolveImage } from "@/data/clinical-image-catalog";
import { BLOOD_SIDE_TABS } from "@/data/side-nav";
import Anemia from "@/pages/Anemia";
import ImageGallery from "@/pages/ImageGallery";
import ThrombocytosisAlgorithm from "./ThrombocytosisAlgorithm";
import {
  THROMBOCYTOSIS_ADDRESS_CAUSE,
  THROMBOCYTOSIS_ALGORITHM_ID,
  THROMBOCYTOSIS_ALL_NEGATIVE,
  THROMBOCYTOSIS_ALT,
  THROMBOCYTOSIS_ASPIRIN_FOLLOWUP,
  THROMBOCYTOSIS_ASPIRIN_WARNING,
  THROMBOCYTOSIS_ASSESS_PARALLEL,
  THROMBOCYTOSIS_AVWS_INTRO,
  THROMBOCYTOSIS_AVWS_LABS,
  THROMBOCYTOSIS_AVWS_TESTING,
  THROMBOCYTOSIS_BCR_ACTION,
  THROMBOCYTOSIS_BCR_POSITIVE,
  THROMBOCYTOSIS_CHART_SUBTITLE,
  THROMBOCYTOSIS_CHART_TITLE,
  THROMBOCYTOSIS_CLEAR_REACTIVE_QUESTION,
  THROMBOCYTOSIS_CLONAL_CLUES,
  THROMBOCYTOSIS_CLONAL_HEADING,
  THROMBOCYTOSIS_CONFIRM_HEADING,
  THROMBOCYTOSIS_CONFIRM_POINTS,
  THROMBOCYTOSIS_CREDIT,
  THROMBOCYTOSIS_DRIVER_ACTION,
  THROMBOCYTOSIS_DRIVER_POSITIVE,
  THROMBOCYTOSIS_EMERGENCY_HEADING,
  THROMBOCYTOSIS_EMERGENCY_POINTS,
  THROMBOCYTOSIS_ET_POSSIBLE,
  THROMBOCYTOSIS_FOOTNOTE,
  THROMBOCYTOSIS_GALLERY_LABEL,
  THROMBOCYTOSIS_HASH_PATH,
  THROMBOCYTOSIS_HEADING,
  THROMBOCYTOSIS_IMAGE_BYTES,
  THROMBOCYTOSIS_IMAGE_PATH,
  THROMBOCYTOSIS_IMAGE_SHA256,
  THROMBOCYTOSIS_LAB_HEADING,
  THROMBOCYTOSIS_LABS,
  THROMBOCYTOSIS_NGS,
  THROMBOCYTOSIS_NO,
  THROMBOCYTOSIS_NORMALIZES,
  THROMBOCYTOSIS_PATH,
  THROMBOCYTOSIS_PERSISTS,
  THROMBOCYTOSIS_REACTIVE_CAUSES,
  THROMBOCYTOSIS_REACTIVE_COEXIST,
  THROMBOCYTOSIS_REACTIVE_HEADING,
  THROMBOCYTOSIS_REFER,
  THROMBOCYTOSIS_REPEAT_CBC,
  THROMBOCYTOSIS_RESOLVED,
  THROMBOCYTOSIS_SEARCH,
  THROMBOCYTOSIS_SOURCES,
  THROMBOCYTOSIS_SRC,
  THROMBOCYTOSIS_STOP_WORKUP,
  THROMBOCYTOSIS_TEST_CALR_MPL,
  THROMBOCYTOSIS_TEST_JAK2_BCR,
  THROMBOCYTOSIS_TRUE_QUESTION,
  THROMBOCYTOSIS_URGENT_PLATELETS,
  THROMBOCYTOSIS_URGENT_REFERRAL,
  THROMBOCYTOSIS_YES,
} from "./thrombocytosisAlgorithm";

const originalScrollIntoView = Element.prototype.scrollIntoView;

afterEach(() => {
  window.location.hash = "";
  Element.prototype.scrollIntoView = originalScrollIntoView;
  vi.restoreAllMocks();
});

function LocationProbe() {
  const location = useLocation();
  return <div data-testid="location">{`${location.pathname}${location.search}${location.hash}`}</div>;
}

describe("Thrombocytosis section", () => {
  it("keeps the committed JPEG byte-for-byte", () => {
    const buf = readFileSync(THROMBOCYTOSIS_IMAGE_PATH);
    expect(buf.byteLength).toBe(THROMBOCYTOSIS_IMAGE_BYTES);
    expect(createHash("sha256").update(buf).digest("hex")).toBe(THROMBOCYTOSIS_IMAGE_SHA256);
  });

  it("renders the zoomable flowchart under the stable anchor with a verbatim transcript", () => {
    render(<ThrombocytosisAlgorithm />);

    const section = document.getElementById(THROMBOCYTOSIS_ALGORITHM_ID);
    expect(section).not.toBeNull();
    expect(section).toHaveClass("scroll-mt-32");
    expect(section).toHaveClass("min-w-0");

    const heading = within(section as HTMLElement).getByRole("heading", { name: THROMBOCYTOSIS_HEADING });
    const image = within(section as HTMLElement).getByRole("img", { name: THROMBOCYTOSIS_ALT });
    expect(image).toHaveAttribute("src", THROMBOCYTOSIS_SRC);
    expect(image).toHaveClass("object-contain", "max-w-full", "w-full");
    expect(heading.compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(section as HTMLElement).queryByText("Tap to enlarge.")).toBeNull();
    expect(THROMBOCYTOSIS_ALT.length).toBeLessThan(220);
    expect(screen.getByRole("button", { name: `Zoom: ${THROMBOCYTOSIS_ALT}` })).toBeInTheDocument();

    const transcript = document.getElementById(`${THROMBOCYTOSIS_ALGORITHM_ID}-transcript`);
    expect(transcript).not.toBeNull();
    expect(transcript).toHaveClass("sr-only");
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_CHART_TITLE);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_CHART_SUBTITLE);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_EMERGENCY_HEADING);
    for (const point of THROMBOCYTOSIS_EMERGENCY_POINTS) {
      expect(transcript).toHaveTextContent(point);
    }
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_URGENT_REFERRAL);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_URGENT_PLATELETS);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_ASPIRIN_WARNING);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_ASPIRIN_FOLLOWUP);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_CONFIRM_HEADING);
    for (const point of THROMBOCYTOSIS_CONFIRM_POINTS) {
      expect(transcript).toHaveTextContent(point);
    }
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_AVWS_INTRO);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_AVWS_TESTING);
    for (const lab of THROMBOCYTOSIS_AVWS_LABS) {
      expect(transcript).toHaveTextContent(lab);
    }
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_TRUE_QUESTION);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_YES);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_ASSESS_PARALLEL);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_NO);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_RESOLVED);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_REACTIVE_HEADING);
    for (const cause of THROMBOCYTOSIS_REACTIVE_CAUSES) {
      expect(transcript).toHaveTextContent(cause);
    }
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_LAB_HEADING);
    for (const lab of THROMBOCYTOSIS_LABS) {
      expect(transcript).toHaveTextContent(lab);
    }
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_CLONAL_HEADING);
    for (const clue of THROMBOCYTOSIS_CLONAL_CLUES) {
      expect(transcript).toHaveTextContent(clue);
    }
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_REACTIVE_COEXIST);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_CLEAR_REACTIVE_QUESTION);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_ADDRESS_CAUSE);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_REPEAT_CBC);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_NORMALIZES);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_STOP_WORKUP);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_PERSISTS);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_REFER);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_TEST_JAK2_BCR);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_TEST_CALR_MPL);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_BCR_POSITIVE);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_BCR_ACTION);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_DRIVER_POSITIVE);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_DRIVER_ACTION);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_ALL_NEGATIVE);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_ET_POSSIBLE);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_NGS);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_FOOTNOTE);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_SOURCES);
    expect(transcript).toHaveTextContent(THROMBOCYTOSIS_CREDIT);
    expect(transcript).toHaveTextContent("BCR::ABL1");
    expect(transcript).not.toHaveTextContent("plasma exchange");
  });

  it("opens the image viewer and zooms in when the flowchart is tapped", () => {
    render(<ThrombocytosisAlgorithm />);

    fireEvent.click(screen.getByRole("button", { name: `Zoom: ${THROMBOCYTOSIS_ALT}` }));

    const dialog = screen.getByRole("dialog");
    const enlarged = within(dialog).getByRole("img", { name: THROMBOCYTOSIS_ALT });
    expect(enlarged).toHaveAttribute("src", THROMBOCYTOSIS_SRC);
    expect(within(dialog).getByText("1.0×")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByTitle("Zoom in (+)"));
    expect(within(dialog).getByText("1.5×")).toBeInTheDocument();
  });

  it("renders on the Blood thrombocytosis tab", () => {
    render(
      <MemoryRouter initialEntries={[THROMBOCYTOSIS_PATH]}>
        <Anemia />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: THROMBOCYTOSIS_HEADING })).toHaveAttribute("aria-current", "page");
    expect(document.getElementById(THROMBOCYTOSIS_ALGORITHM_ID)).not.toBeNull();
    expect(screen.getByRole("img", { name: THROMBOCYTOSIS_ALT })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: THROMBOCYTOSIS_GALLERY_LABEL })).toHaveAttribute(
      "href",
      `#${THROMBOCYTOSIS_ALGORITHM_ID}`,
    );
  });

  it("auto-switches to the thrombocytosis tab when the algorithm hash is present", async () => {
    window.location.hash = `#${THROMBOCYTOSIS_ALGORITHM_ID}`;
    const scrolled: Element[] = [];
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this);
    };

    render(
      <MemoryRouter initialEntries={["/anemia"]}>
        <Anemia />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: THROMBOCYTOSIS_HEADING })).toHaveAttribute("aria-current", "page");
    expect(document.getElementById(THROMBOCYTOSIS_ALGORITHM_ID)).not.toBeNull();

    await waitFor(() => {
      expect(scrolled.some((el) => el.id === THROMBOCYTOSIS_ALGORITHM_ID)).toBe(true);
    });
  });

  it("does not open thrombocytosis when a different hash is set", async () => {
    window.location.hash = "#unrelated";
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;

    render(
      <MemoryRouter initialEntries={["/anemia"]}>
        <Anemia />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "Hematology Evaluators" })).toBeInTheDocument();
    expect(document.getElementById(THROMBOCYTOSIS_ALGORITHM_ID)).toBeNull();
    await waitFor(() => {
      expect(screen.getByRole("link", { name: "Anemia Evaluator" })).toHaveAttribute("aria-current", "page");
    });
    expect(scroll).not.toHaveBeenCalled();
  });

  it("lists Thrombocytosis under the Blood sidebar group", () => {
    expect(
      BLOOD_SIDE_TABS.some((tab) => tab.tab === "thrombocytosis" && tab.label === THROMBOCYTOSIS_HEADING),
    ).toBe(true);

    render(
      <MemoryRouter initialEntries={[THROMBOCYTOSIS_PATH]}>
        <TabNavigation />
      </MemoryRouter>,
    );

    const link = screen.getByRole("link", { name: /thrombocytosis/i });
    expect(link).toHaveAttribute("href", THROMBOCYTOSIS_PATH);
    expect(link).toHaveAttribute("aria-current", "page");
  });

  it("marks Thrombocytosis current in the Blood sidebar on the chart hash", () => {
    render(
      <MemoryRouter initialEntries={[`/anemia#${THROMBOCYTOSIS_ALGORITHM_ID}`]}>
        <TabNavigation />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: /thrombocytosis/i })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: /anemia evaluator/i })).not.toHaveAttribute("aria-current");
  });

  it("indexes the flowchart in the image gallery, catalog, search, and command palette", () => {
    const catalog = resolveImage(THROMBOCYTOSIS_ALGORITHM_ID);
    expect(catalog?.src).toBe(THROMBOCYTOSIS_SRC);
    expect(catalog?.label).toBe(THROMBOCYTOSIS_GALLERY_LABEL);
    expect(catalog?.sourcePages[0]?.path).toBe(THROMBOCYTOSIS_HASH_PATH);

    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[`/images?image=${THROMBOCYTOSIS_ALGORITHM_ID}`]}>
          <ImageGallery />
        </MemoryRouter>
      </HelmetProvider>,
    );

    const images = [...container.querySelectorAll("main img")].map((img) => img.getAttribute("src"));
    expect(images).toEqual([THROMBOCYTOSIS_SRC]);
    expect(container.textContent).toContain(THROMBOCYTOSIS_GALLERY_LABEL);
    expect(container.textContent).toContain(THROMBOCYTOSIS_HEADING);

    for (const term of [
      "thrombocytosis",
      "thrombocythemia",
      "high platelets",
      "essential thrombocythemia",
      "acquired von Willebrand",
    ]) {
      const hits = rankClinicalTopics(term);
      expect(hits[0]?.id, term).toBe(THROMBOCYTOSIS_SEARCH.id);
      expect(hits[0]?.path, term).toBe(THROMBOCYTOSIS_HASH_PATH);
    }

    for (const term of ["ET", "MPN", "JAK2", "CALR", "MPL"]) {
      const hits = rankClinicalTopics(term);
      expect(hits.some((hit) => hit.id === THROMBOCYTOSIS_SEARCH.id), term).toBe(true);
    }

    const palette = SEARCH_ITEMS.find((item) => item.id === THROMBOCYTOSIS_SEARCH.id);
    expect(palette?.path).toBe(THROMBOCYTOSIS_HASH_PATH);
    expect(palette?.label).toBe(THROMBOCYTOSIS_SEARCH.label);
    for (const term of [
      "thrombocytosis",
      "thrombocythemia",
      "high platelets",
      "essential thrombocythemia",
      "et",
      "mpn",
      "jak2",
      "calr",
      "mpl",
      "acquired von willebrand",
    ]) {
      expect(
        palette?.label.toLowerCase().includes(term) ||
          palette?.keywords?.some((keyword) => keyword.toLowerCase().includes(term)),
        term,
      ).toBe(true);
    }
  });

  it("opens the thrombocytosis anchor from app search", () => {
    render(
      <MemoryRouter initialEntries={["/home"]}>
        <GlobalMedSearch />
        <Routes>
          <Route path="*" element={<LocationProbe />} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole("textbox", { name: "Search medications" }), {
      target: { value: "thrombocytosis" },
    });

    const result = screen.getByRole("link", {
      name: /Thrombocytosis/i,
    });
    fireEvent.click(result);
    expect(screen.getByTestId("location")).toHaveTextContent(THROMBOCYTOSIS_HASH_PATH);
  });
});
