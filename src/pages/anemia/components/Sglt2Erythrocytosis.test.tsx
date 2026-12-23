import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SEARCH_ITEMS } from "@/components/CommandPalette/CommandPalette";
import { GlobalMedSearch, rankClinicalTopics } from "@/components/GlobalMedSearch";
import Anemia from "@/pages/Anemia";
import ImageGallery from "@/pages/ImageGallery";
import Erythrocytosis from "./Erythrocytosis";
import Sglt2Erythrocytosis from "./Sglt2Erythrocytosis";
import {
  SGLT2_ERYTHROCYTOSIS_ALT,
  SGLT2_ERYTHROCYTOSIS_CAPTION,
  SGLT2_ERYTHROCYTOSIS_DIFFERENTIAL_ITEM,
  SGLT2_ERYTHROCYTOSIS_HEADING,
  SGLT2_ERYTHROCYTOSIS_ID,
  SGLT2_ERYTHROCYTOSIS_PEARL_HGB,
  SGLT2_ERYTHROCYTOSIS_PEARL_JAK2,
  SGLT2_ERYTHROCYTOSIS_SEARCH,
  SGLT2_ERYTHROCYTOSIS_SRC,
} from "./sglt2Erythrocytosis";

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

describe("SGLT2 inhibitor erythrocytosis", () => {
  it("renders the zoomable chart, pearls, and stable anchor", () => {
    render(<Sglt2Erythrocytosis />);

    const section = document.getElementById(SGLT2_ERYTHROCYTOSIS_ID);
    expect(section).not.toBeNull();
    expect(section).toHaveClass("scroll-mt-32");
    expect(section).toHaveClass("min-w-0");

    const heading = within(section as HTMLElement).getByRole("heading", {
      name: SGLT2_ERYTHROCYTOSIS_HEADING,
    });
    const image = within(section as HTMLElement).getByRole("img", {
      name: SGLT2_ERYTHROCYTOSIS_ALT,
    });
    expect(image).toHaveAttribute("src", SGLT2_ERYTHROCYTOSIS_SRC);
    expect(image).toHaveClass("object-contain", "max-w-full", "w-full");
    expect(heading.compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(section as HTMLElement).getByText(SGLT2_ERYTHROCYTOSIS_PEARL_JAK2)).toBeInTheDocument();
    expect(within(section as HTMLElement).getByText(SGLT2_ERYTHROCYTOSIS_PEARL_HGB)).toBeInTheDocument();
    expect(within(section as HTMLElement).getByText(SGLT2_ERYTHROCYTOSIS_CAPTION)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: `Zoom: ${SGLT2_ERYTHROCYTOSIS_ALT}` }),
    ).toBeInTheDocument();
  });

  it("opens the image viewer and zooms in when the chart is tapped", () => {
    render(<Sglt2Erythrocytosis />);

    fireEvent.click(screen.getByRole("button", { name: `Zoom: ${SGLT2_ERYTHROCYTOSIS_ALT}` }));

    const dialog = screen.getByRole("dialog");
    const enlarged = within(dialog).getByRole("img", { name: SGLT2_ERYTHROCYTOSIS_ALT });
    expect(enlarged).toHaveAttribute("src", SGLT2_ERYTHROCYTOSIS_SRC);
    expect(within(dialog).getByText("1.0×")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByTitle("Zoom in (+)"));
    expect(within(dialog).getByText("1.5×")).toBeInTheDocument();
  });

  it("places the chart and SGLT2 inhibitors in the erythrocytosis differential diagnosis", () => {
    render(<Erythrocytosis />);

    const causes = screen.getByText("Secondary erythrocytosis — causes");
    const chart = document.getElementById(SGLT2_ERYTHROCYTOSIS_ID);
    const management = screen.getByRole("heading", { name: "6. Management & Key Points in PV" });
    expect(chart).not.toBeNull();
    expect(causes.compareDocumentPosition(chart as HTMLElement) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(chart!.compareDocumentPosition(management) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByText(SGLT2_ERYTHROCYTOSIS_DIFFERENTIAL_ITEM)).toBeInTheDocument();
    expect(screen.getByText(/testosterone therapy, anabolic steroids/)).toBeInTheDocument();
    expect(screen.getByText(SGLT2_ERYTHROCYTOSIS_PEARL_JAK2)).toBeInTheDocument();
    expect(screen.getByText(SGLT2_ERYTHROCYTOSIS_PEARL_HGB)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: SGLT2_ERYTHROCYTOSIS_ALT })).toHaveAttribute(
      "src",
      SGLT2_ERYTHROCYTOSIS_SRC,
    );
  });

  it("links the chart from the erythrocytosis section image hyperlinks", () => {
    render(
      <MemoryRouter initialEntries={["/anemia?tab=erythrocytosis"]}>
        <Anemia />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: /SGLT2 Inhibitors and Erythrocytosis/i })).toHaveAttribute(
      "href",
      `#${SGLT2_ERYTHROCYTOSIS_ID}`,
    );
  });

  it("scrolls the anchor into view when the page opens on its hash", async () => {
    window.location.hash = `#${SGLT2_ERYTHROCYTOSIS_ID}`;
    const scrolled: Element[] = [];
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this);
    };

    render(
      <MemoryRouter initialEntries={[`/anemia?tab=erythrocytosis#${SGLT2_ERYTHROCYTOSIS_ID}`]}>
        <Anemia />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(scrolled.some((el) => el.id === SGLT2_ERYTHROCYTOSIS_ID)).toBe(true);
    });
  });

  it("does not scroll the chart when a different hash is set", async () => {
    window.location.hash = "#polycythemia-evaluation";
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;

    render(<Sglt2Erythrocytosis />);

    await waitFor(() => {
      expect(document.getElementById(SGLT2_ERYTHROCYTOSIS_ID)).not.toBeNull();
    });
    expect(scroll).not.toHaveBeenCalled();
  });

  it("auto-switches to the Erythrocytosis / PV tab on hash navigation", async () => {
    render(
      <MemoryRouter initialEntries={[`/anemia#${SGLT2_ERYTHROCYTOSIS_ID}`]}>
        <Anemia />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(document.getElementById(SGLT2_ERYTHROCYTOSIS_ID)).not.toBeNull();
    });
    expect(screen.getByRole("link", { name: "Erythrocytosis / PV" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Anemia Evaluator" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("heading", { name: SGLT2_ERYTHROCYTOSIS_HEADING })).toBeInTheDocument();
  });

  it("indexes the chart in the image gallery, search, and command palette", () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[`/images?image=${SGLT2_ERYTHROCYTOSIS_ID}`]}>
          <ImageGallery />
        </MemoryRouter>
      </HelmetProvider>,
    );

    const images = [...container.querySelectorAll("main img")].map((img) => img.getAttribute("src"));
    expect(images).toEqual([SGLT2_ERYTHROCYTOSIS_SRC]);
    expect(container.textContent).toContain("SGLT2 Inhibitors and Erythrocytosis");
    expect(container.textContent).toContain("Erythrocytosis / PV");

    for (const term of ["sglt2 inhibitor erythrocytosis", "sglt2 erythrocytosis", "jardiance erythrocytosis"]) {
      const hits = rankClinicalTopics(term);
      expect(hits[0]?.id, term).toBe(SGLT2_ERYTHROCYTOSIS_SEARCH.id);
      expect(hits[0]?.path, term).toBe(SGLT2_ERYTHROCYTOSIS_SEARCH.path);
    }

    const palette = SEARCH_ITEMS.find((item) => item.id === SGLT2_ERYTHROCYTOSIS_SEARCH.id);
    expect(palette?.path).toBe(SGLT2_ERYTHROCYTOSIS_SEARCH.path);
    expect(palette?.label).toBe(SGLT2_ERYTHROCYTOSIS_HEADING);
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
      target: { value: "sglt2 inhibitor erythrocytosis" },
    });

    const result = screen.getByRole("link", { name: /SGLT2 inhibitor erythrocytosis/i });
    fireEvent.click(result);
    expect(screen.getByTestId("location")).toHaveTextContent(SGLT2_ERYTHROCYTOSIS_SEARCH.path);
  });
});
