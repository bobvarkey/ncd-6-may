import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SEARCH_ITEMS } from "@/components/CommandPalette/CommandPalette";
import { rankClinicalTopics } from "@/components/GlobalMedSearch";
import { TabNavigation } from "@/components/TabNavigation";
import { BLOOD_SIDE_TABS } from "@/data/side-nav";
import Anemia from "@/pages/Anemia";
import ImageGallery from "@/pages/ImageGallery";
import Eosinophilia from "./Eosinophilia";
import {
  EOSINOPHILIA_AEC,
  EOSINOPHILIA_ALGORITHM_ID,
  EOSINOPHILIA_ALT,
  EOSINOPHILIA_CAPTION,
  EOSINOPHILIA_HASH_PATH,
  EOSINOPHILIA_HEADING,
  EOSINOPHILIA_MYELOPROLIFERATIVE,
  EOSINOPHILIA_MYELOPROLIFERATIVE_LABS,
  EOSINOPHILIA_OTHER_HES,
  EOSINOPHILIA_OTHER_HES_LABS,
  EOSINOPHILIA_OVERLAP_CONDITIONS,
  EOSINOPHILIA_PATH,
  EOSINOPHILIA_SEARCH,
  EOSINOPHILIA_SECONDARY_CAUSES,
  EOSINOPHILIA_SECONDARY_QUESTION,
  EOSINOPHILIA_SRC,
} from "./eosinophiliaAlgorithm";

const originalScrollIntoView = Element.prototype.scrollIntoView;

afterEach(() => {
  window.location.hash = "";
  Element.prototype.scrollIntoView = originalScrollIntoView;
  vi.restoreAllMocks();
});

describe("Eosinophilia section", () => {
  it("renders the zoomable flowchart under the stable anchor with verbatim branches", () => {
    render(<Eosinophilia />);

    const section = document.getElementById(EOSINOPHILIA_ALGORITHM_ID);
    expect(section).not.toBeNull();
    expect(section).toHaveClass("scroll-mt-28");
    expect(section).toHaveClass("min-w-0");

    expect(
      within(section as HTMLElement).getByRole("heading", { name: EOSINOPHILIA_HEADING }),
    ).toBeInTheDocument();
    expect(within(section as HTMLElement).getByText(EOSINOPHILIA_AEC)).toBeInTheDocument();

    const image = within(section as HTMLElement).getByRole("img", { name: EOSINOPHILIA_ALT });
    expect(image).toHaveAttribute("src", EOSINOPHILIA_SRC);
    expect(image).toHaveClass("object-contain", "max-w-full", "w-full");
    expect(screen.getByRole("button", { name: `Zoom: ${EOSINOPHILIA_ALT}` })).toBeInTheDocument();
    expect(screen.getByText(EOSINOPHILIA_CAPTION)).toBeInTheDocument();

    expect(screen.getByText(EOSINOPHILIA_SECONDARY_QUESTION)).toBeInTheDocument();
    for (const cause of EOSINOPHILIA_SECONDARY_CAUSES) {
      expect(screen.getByText(cause)).toBeInTheDocument();
    }
    for (const lab of [...EOSINOPHILIA_MYELOPROLIFERATIVE_LABS, ...EOSINOPHILIA_OTHER_HES_LABS]) {
      expect(screen.getByText(lab)).toBeInTheDocument();
    }
    expect(screen.getByText(EOSINOPHILIA_MYELOPROLIFERATIVE)).toBeInTheDocument();
    for (const syndrome of EOSINOPHILIA_OTHER_HES) {
      expect(screen.getAllByText(syndrome).length).toBeGreaterThan(0);
    }
    for (const condition of EOSINOPHILIA_OVERLAP_CONDITIONS) {
      expect(screen.getByText(condition)).toBeInTheDocument();
    }
  });

  it("opens the image viewer and zooms in when the flowchart is tapped", () => {
    render(<Eosinophilia />);

    fireEvent.click(screen.getByRole("button", { name: `Zoom: ${EOSINOPHILIA_ALT}` }));

    const dialog = screen.getByRole("dialog");
    const enlarged = within(dialog).getByRole("img", { name: EOSINOPHILIA_ALT });
    expect(enlarged).toHaveAttribute("src", EOSINOPHILIA_SRC);
    expect(within(dialog).getByText("1.0×")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByTitle("Zoom in (+)"));
    expect(within(dialog).getByText("1.5×")).toBeInTheDocument();
  });

  it("renders on the Blood eosinophilia tab", () => {
    render(
      <MemoryRouter initialEntries={[EOSINOPHILIA_PATH]}>
        <Anemia />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: "Eosinophilia" })).toHaveAttribute("aria-current", "page");
    expect(document.getElementById(EOSINOPHILIA_ALGORITHM_ID)).not.toBeNull();
    expect(screen.getByRole("img", { name: EOSINOPHILIA_ALT })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Eosinophilia Diagnostic Flowchart" })).toHaveAttribute(
      "href",
      `#${EOSINOPHILIA_ALGORITHM_ID}`,
    );
  });

  it("auto-switches to the eosinophilia tab when the algorithm hash is present", async () => {
    window.location.hash = `#${EOSINOPHILIA_ALGORITHM_ID}`;
    const scrolled: Element[] = [];
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this);
    };

    render(
      <MemoryRouter initialEntries={["/anemia"]}>
        <Anemia />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: "Eosinophilia" })).toHaveAttribute("aria-current", "page");
    expect(document.getElementById(EOSINOPHILIA_ALGORITHM_ID)).not.toBeNull();

    await waitFor(() => {
      expect(scrolled.some((el) => el.id === EOSINOPHILIA_ALGORITHM_ID)).toBe(true);
    });
  });

  it("does not open eosinophilia when a different hash is set", async () => {
    window.location.hash = "#unrelated";
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;

    render(
      <MemoryRouter initialEntries={["/anemia"]}>
        <Anemia />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "Hematology Evaluators" })).toBeInTheDocument();
    expect(document.getElementById(EOSINOPHILIA_ALGORITHM_ID)).toBeNull();
    await waitFor(() => {
      expect(screen.getByRole("link", { name: "Anemia Evaluator" })).toHaveAttribute("aria-current", "page");
    });
    expect(scroll).not.toHaveBeenCalled();
  });

  it("lists Eosinophilia under the Blood sidebar group", () => {
    expect(BLOOD_SIDE_TABS.some((tab) => tab.tab === "eosinophilia" && tab.label === "Eosinophilia")).toBe(true);

    render(
      <MemoryRouter initialEntries={[EOSINOPHILIA_PATH]}>
        <TabNavigation />
      </MemoryRouter>,
    );

    const link = screen.getByRole("link", { name: /eosinophilia/i });
    expect(link).toHaveAttribute("href", EOSINOPHILIA_PATH);
    expect(link).toHaveAttribute("aria-current", "page");
  });

  it("indexes the flowchart in the image gallery, search, and command palette", () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[`/images?image=${EOSINOPHILIA_ALGORITHM_ID}`]}>
          <ImageGallery />
        </MemoryRouter>
      </HelmetProvider>,
    );

    const images = [...container.querySelectorAll("main img")].map((img) => img.getAttribute("src"));
    expect(images).toEqual([EOSINOPHILIA_SRC]);
    expect(container.textContent).toContain("Eosinophilia Diagnostic Flowchart");
    expect(container.textContent).toContain("Eosinophilia");

    const hits = rankClinicalTopics("eosinophilia");
    expect(hits[0]?.id).toBe(EOSINOPHILIA_SEARCH.id);
    expect(hits[0]?.path).toBe(EOSINOPHILIA_HASH_PATH);

    const palette = SEARCH_ITEMS.find((item) => item.id === EOSINOPHILIA_SEARCH.id);
    expect(palette?.path).toBe(EOSINOPHILIA_HASH_PATH);
    expect(palette?.label).toBe(EOSINOPHILIA_SEARCH.label);
  });
});
