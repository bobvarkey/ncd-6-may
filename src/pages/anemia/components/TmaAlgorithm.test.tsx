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
import TmaAlgorithm from "./TmaAlgorithm";
import {
  TMA_ADAMTS13_EXCLUDES,
  TMA_ALGORITHM_ID,
  TMA_ALT,
  TMA_COMPLEMENT_AHUS,
  TMA_COMPLEMENT_FOOTNOTE,
  TMA_COMPLEMENT_PREDISPOSITION,
  TMA_COMPLEMENT_PREDISPOSITION_HEADING,
  TMA_DIC,
  TMA_DIC_DETAIL,
  TMA_ECULIZUMAB,
  TMA_EXCLUDE_DIFFERENTIAL,
  TMA_GALLERY_LABEL,
  TMA_HASH_PATH,
  TMA_HEADING,
  TMA_IMAGE_BYTES,
  TMA_IMAGE_PATH,
  TMA_IMAGE_SHA256,
  TMA_INITIAL_HEADING,
  TMA_INITIAL_POINTS,
  TMA_LABS,
  TMA_NO_HEADING,
  TMA_NO_POINTS,
  TMA_NON_COMPLEMENT_CAUSES,
  TMA_NON_COMPLEMENT_QUESTION,
  TMA_PATH,
  TMA_PENDING_HEADING,
  TMA_PENDING_POINTS,
  TMA_POST_TRANSPLANT_AHUS,
  TMA_PREGNANCY_AHUS,
  TMA_RECOGNIZE,
  TMA_SEARCH,
  TMA_SRC,
  TMA_SUPPORTIVE_HEADING,
  TMA_SUPPORTIVE_POINTS,
  TMA_TTP,
  TMA_TTP_DETAIL,
  TMA_TTP_TREATMENT,
  TMA_YES_HEADING,
  TMA_YES_POINTS,
} from "./tmaAlgorithm";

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

describe("Thrombotic microangiopathy section", () => {
  it("keeps the committed JPEG byte-for-byte", () => {
    const buf = readFileSync(TMA_IMAGE_PATH);
    expect(buf.byteLength).toBe(TMA_IMAGE_BYTES);
    expect(createHash("sha256").update(buf).digest("hex")).toBe(TMA_IMAGE_SHA256);
  });

  it("renders the zoomable flowchart under the stable anchor with a verbatim transcript", () => {
    render(<TmaAlgorithm />);

    const section = document.getElementById(TMA_ALGORITHM_ID);
    expect(section).not.toBeNull();
    expect(section).toHaveClass("scroll-mt-32");
    expect(section).toHaveClass("min-w-0");

    const heading = within(section as HTMLElement).getByRole("heading", { name: TMA_HEADING });
    const image = within(section as HTMLElement).getByRole("img", { name: TMA_ALT });
    expect(image).toHaveAttribute("src", TMA_SRC);
    expect(image).toHaveClass("object-contain", "max-w-full", "w-full");
    expect(heading.compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(section as HTMLElement).queryByText("Tap to enlarge.")).toBeNull();
    expect(TMA_ALT.length).toBeLessThan(220);
    expect(screen.getByRole("button", { name: `Zoom: ${TMA_ALT}` })).toBeInTheDocument();

    const transcript = document.getElementById(`${TMA_ALGORITHM_ID}-transcript`);
    expect(transcript).not.toBeNull();
    expect(transcript).toHaveClass("sr-only");
    expect(transcript).toHaveTextContent(TMA_RECOGNIZE);
    for (const lab of TMA_LABS) {
      expect(transcript).toHaveTextContent(lab);
    }
    expect(transcript).toHaveTextContent(TMA_DIC);
    expect(transcript).toHaveTextContent(TMA_DIC_DETAIL);
    expect(transcript).toHaveTextContent(TMA_SUPPORTIVE_HEADING);
    for (const point of TMA_SUPPORTIVE_POINTS) {
      expect(transcript).toHaveTextContent(point);
    }
    expect(transcript).toHaveTextContent(TMA_INITIAL_HEADING);
    for (const point of TMA_INITIAL_POINTS) {
      expect(transcript).toHaveTextContent(point);
    }
    expect(transcript).toHaveTextContent(TMA_PENDING_HEADING);
    for (const point of TMA_PENDING_POINTS) {
      expect(transcript).toHaveTextContent(point);
    }
    expect(transcript).toHaveTextContent(TMA_TTP);
    expect(transcript).toHaveTextContent(TMA_TTP_DETAIL);
    for (const line of TMA_TTP_TREATMENT) {
      expect(transcript).toHaveTextContent(line);
    }
    expect(transcript).toHaveTextContent(TMA_ADAMTS13_EXCLUDES);
    expect(transcript).toHaveTextContent(TMA_NON_COMPLEMENT_QUESTION);
    expect(transcript).toHaveTextContent(TMA_YES_HEADING);
    for (const point of TMA_YES_POINTS) {
      expect(transcript).toHaveTextContent(point);
    }
    for (const cause of TMA_NON_COMPLEMENT_CAUSES) {
      expect(transcript).toHaveTextContent(cause.title);
      for (const detail of cause.details) {
        expect(transcript).toHaveTextContent(detail);
      }
      for (const line of cause.treatment) {
        expect(transcript).toHaveTextContent(line);
      }
    }
    expect(transcript).toHaveTextContent(TMA_NO_HEADING);
    for (const point of TMA_NO_POINTS) {
      expect(transcript).toHaveTextContent(point);
    }
    expect(transcript).toHaveTextContent(TMA_EXCLUDE_DIFFERENTIAL);
    expect(transcript).toHaveTextContent(TMA_COMPLEMENT_AHUS);
    expect(transcript).toHaveTextContent(TMA_PREGNANCY_AHUS);
    expect(transcript).toHaveTextContent(TMA_POST_TRANSPLANT_AHUS);
    expect(transcript).toHaveTextContent(TMA_ECULIZUMAB);
    expect(transcript).toHaveTextContent(TMA_COMPLEMENT_PREDISPOSITION_HEADING);
    for (const item of TMA_COMPLEMENT_PREDISPOSITION) {
      expect(transcript).toHaveTextContent(item);
    }
    expect(transcript).toHaveTextContent(TMA_COMPLEMENT_FOOTNOTE);
    expect(transcript).toHaveTextContent("and and review need for eculizumab");
    expect(transcript).toHaveTextContent("see Table 5");
    expect(transcript).not.toHaveTextContent("plasma exchange");
  });

  it("opens the image viewer and zooms in when the flowchart is tapped", () => {
    render(<TmaAlgorithm />);

    fireEvent.click(screen.getByRole("button", { name: `Zoom: ${TMA_ALT}` }));

    const dialog = screen.getByRole("dialog");
    const enlarged = within(dialog).getByRole("img", { name: TMA_ALT });
    expect(enlarged).toHaveAttribute("src", TMA_SRC);
    expect(within(dialog).getByText("1.0×")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByTitle("Zoom in (+)"));
    expect(within(dialog).getByText("1.5×")).toBeInTheDocument();
  });

  it("renders on the Blood thrombotic microangiopathy tab", () => {
    render(
      <MemoryRouter initialEntries={[TMA_PATH]}>
        <Anemia />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: TMA_HEADING })).toHaveAttribute("aria-current", "page");
    expect(document.getElementById(TMA_ALGORITHM_ID)).not.toBeNull();
    expect(screen.getByRole("img", { name: TMA_ALT })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: TMA_GALLERY_LABEL })).toHaveAttribute(
      "href",
      `#${TMA_ALGORITHM_ID}`,
    );
  });

  it("auto-switches to the thrombotic microangiopathy tab when the algorithm hash is present", async () => {
    window.location.hash = `#${TMA_ALGORITHM_ID}`;
    const scrolled: Element[] = [];
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this);
    };

    render(
      <MemoryRouter initialEntries={["/anemia"]}>
        <Anemia />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: TMA_HEADING })).toHaveAttribute("aria-current", "page");
    expect(document.getElementById(TMA_ALGORITHM_ID)).not.toBeNull();

    await waitFor(() => {
      expect(scrolled.some((el) => el.id === TMA_ALGORITHM_ID)).toBe(true);
    });
  });

  it("does not open thrombotic microangiopathy when a different hash is set", async () => {
    window.location.hash = "#unrelated";
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;

    render(
      <MemoryRouter initialEntries={["/anemia"]}>
        <Anemia />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "Hematology Evaluators" })).toBeInTheDocument();
    expect(document.getElementById(TMA_ALGORITHM_ID)).toBeNull();
    await waitFor(() => {
      expect(screen.getByRole("link", { name: "Anemia Evaluator" })).toHaveAttribute("aria-current", "page");
    });
    expect(scroll).not.toHaveBeenCalled();
  });

  it("lists Thrombotic microangiopathy under the Blood sidebar group", () => {
    expect(BLOOD_SIDE_TABS.some((tab) => tab.tab === "tma" && tab.label === TMA_HEADING)).toBe(true);

    render(
      <MemoryRouter initialEntries={[TMA_PATH]}>
        <TabNavigation />
      </MemoryRouter>,
    );

    const link = screen.getByRole("link", { name: /thrombotic microangiopathy/i });
    expect(link).toHaveAttribute("href", TMA_PATH);
    expect(link).toHaveAttribute("aria-current", "page");
  });

  it("marks Thrombotic microangiopathy current in the Blood sidebar on the chart hash", { timeout: 15_000 }, () => {
    render(
      <MemoryRouter initialEntries={[`/anemia#${TMA_ALGORITHM_ID}`]}>
        <TabNavigation />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: /thrombotic microangiopathy/i })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: /anemia evaluator/i })).not.toHaveAttribute("aria-current");
  });

  it("indexes the flowchart in the image gallery, catalog, search, and command palette", () => {
    const catalog = resolveImage(TMA_ALGORITHM_ID);
    expect(catalog?.src).toBe(TMA_SRC);
    expect(catalog?.label).toBe(TMA_GALLERY_LABEL);
    expect(catalog?.sourcePages[0]?.path).toBe(TMA_HASH_PATH);

    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[`/images?image=${TMA_ALGORITHM_ID}`]}>
          <ImageGallery />
        </MemoryRouter>
      </HelmetProvider>,
    );

    const images = [...container.querySelectorAll("main img")].map((img) => img.getAttribute("src"));
    expect(images).toEqual([TMA_SRC]);
    expect(container.textContent).toContain(TMA_GALLERY_LABEL);
    expect(container.textContent).toContain(TMA_HEADING);

    for (const term of ["TMA", "thrombotic microangiopathy", "TTP", "HUS", "aHUS", "ADAMTS13"]) {
      const hits = rankClinicalTopics(term);
      expect(hits[0]?.id, term).toBe(TMA_SEARCH.id);
      expect(hits[0]?.path, term).toBe(TMA_HASH_PATH);
    }

    const palette = SEARCH_ITEMS.find((item) => item.id === TMA_SEARCH.id);
    expect(palette?.path).toBe(TMA_HASH_PATH);
    expect(palette?.label).toBe(TMA_SEARCH.label);
    for (const term of ["tma", "thrombotic microangiopathy", "ttp", "hus", "ahus", "adamts13"]) {
      expect(
        palette?.label.toLowerCase().includes(term) ||
          palette?.keywords?.some((keyword) => keyword.toLowerCase().includes(term)),
        term,
      ).toBe(true);
    }
  });

  it("opens the thrombotic microangiopathy anchor from app search", () => {
    render(
      <MemoryRouter initialEntries={["/home"]}>
        <GlobalMedSearch />
        <Routes>
          <Route path="*" element={<LocationProbe />} />
        </Routes>
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByRole("textbox", { name: "Search medications" }), {
      target: { value: "ADAMTS13" },
    });

    const result = screen.getByRole("link", {
      name: /Thrombotic microangiopathy/i,
    });
    fireEvent.click(result);
    expect(screen.getByTestId("location")).toHaveTextContent(TMA_HASH_PATH);
  });
});
