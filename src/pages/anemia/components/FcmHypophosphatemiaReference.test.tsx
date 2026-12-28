import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { SEARCH_ITEMS } from "@/components/CommandPalette/CommandPalette";
import { rankClinicalTopics } from "@/components/GlobalMedSearch";
import Anemia from "@/pages/Anemia";
import FCMHypophosphatemia from "@/pages/FCMHypophosphatemia";
import ImageGallery from "@/pages/ImageGallery";
import FcmHypophosphatemiaReference from "./FcmHypophosphatemiaReference";
import IronTherapy from "./IronTherapy";
import {
  FCM_HYPOPHOSPHATEMIA_REFERENCE_ALT,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_CAPTION,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_GALLERY_LABEL,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_HEADING,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_ID,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_PATH,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_SEARCH,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_SRC,
} from "./fcmHypophosphatemiaReference";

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

function renderAnemia(entry = "/anemia") {
  return render(
    <MemoryRouter initialEntries={[entry]}>
      <Anemia />
    </MemoryRouter>,
  );
}

describe("FCM hypophosphatemia reference chart", () => {
  it("renders the zoomable chart under its heading with a stable anchor", () => {
    render(<FcmHypophosphatemiaReference />);

    const section = document.getElementById(FCM_HYPOPHOSPHATEMIA_REFERENCE_ID);
    expect(section).not.toBeNull();
    expect(section).toHaveClass("scroll-mt-56");
    expect(section).toHaveClass("min-w-0");

    const heading = within(section as HTMLElement).getByRole("heading", {
      name: FCM_HYPOPHOSPHATEMIA_REFERENCE_HEADING,
    });
    const image = within(section as HTMLElement).getByRole("img", {
      name: FCM_HYPOPHOSPHATEMIA_REFERENCE_ALT,
    });
    expect(image).toHaveAttribute("src", FCM_HYPOPHOSPHATEMIA_REFERENCE_SRC);
    expect(image).toHaveClass("object-contain", "max-w-full", "w-full");
    expect(heading.compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(section as HTMLElement).getByText(FCM_HYPOPHOSPHATEMIA_REFERENCE_CAPTION)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: `Zoom: ${FCM_HYPOPHOSPHATEMIA_REFERENCE_ALT}` }),
    ).toBeInTheDocument();
  });

  it("opens the image viewer and zooms in when the chart is tapped", () => {
    render(<FcmHypophosphatemiaReference />);

    fireEvent.click(screen.getByRole("button", { name: `Zoom: ${FCM_HYPOPHOSPHATEMIA_REFERENCE_ALT}` }));

    const dialog = screen.getByRole("dialog");
    const enlarged = within(dialog).getByRole("img", { name: FCM_HYPOPHOSPHATEMIA_REFERENCE_ALT });
    expect(enlarged).toHaveAttribute("src", FCM_HYPOPHOSPHATEMIA_REFERENCE_SRC);
    expect(within(dialog).getByText("1.0×")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByTitle("Zoom in (+)"));
    expect(within(dialog).getByText("1.5×")).toBeInTheDocument();
  });

  it("places the chart in the IV iron FCM adverse events section after the FCM notes", () => {
    render(<IronTherapy />);

    fireEvent.click(screen.getByRole("button", { name: /IV Iron Replacement Therapy/i }));

    const chart = document.getElementById(FCM_HYPOPHOSPHATEMIA_REFERENCE_ID);
    expect(chart).not.toBeNull();
    const fcmNote = screen.getByText("Ferric Carboxymaltose");
    const sucroseDosing = screen.getByText("Ferric Sucrose (IS) — Detailed Dosing");
    expect(fcmNote.compareDocumentPosition(chart as HTMLElement) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(chart!.compareDocumentPosition(sucroseDosing) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(
      within(chart as HTMLElement).getByRole("img", { name: FCM_HYPOPHOSPHATEMIA_REFERENCE_ALT }),
    ).toHaveAttribute("src", expect.stringContaining("fcm-hypophosphatemia-reference"));
  });

  it("opens the collapsed IV iron section and scrolls the chart into view on its hash", async () => {
    window.location.hash = `#${FCM_HYPOPHOSPHATEMIA_REFERENCE_ID}`;
    const scrolled: Element[] = [];
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this);
    };

    renderAnemia(`/anemia#${FCM_HYPOPHOSPHATEMIA_REFERENCE_ID}`);

    await waitFor(() => {
      expect(document.getElementById(FCM_HYPOPHOSPHATEMIA_REFERENCE_ID)).not.toBeNull();
    });
    await waitFor(() => {
      expect(scrolled.some((el) => el.id === FCM_HYPOPHOSPHATEMIA_REFERENCE_ID)).toBe(true);
    });
  });

  it("does not scroll the chart when a different hash is set", async () => {
    window.location.hash = "#ganzoni";
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;

    renderAnemia("/anemia");

    fireEvent.click(screen.getByRole("button", { name: /IV Iron Replacement Therapy/i }));
    await waitFor(() => {
      expect(document.getElementById(FCM_HYPOPHOSPHATEMIA_REFERENCE_ID)).not.toBeNull();
    });
    expect(scroll).not.toHaveBeenCalled();
  });

  it("places the same chart on the iron calculator tab", () => {
    renderAnemia("/anemia?tab=iron");

    expect(
      screen.getByRole("link", { name: FCM_HYPOPHOSPHATEMIA_REFERENCE_GALLERY_LABEL }),
    ).toHaveAttribute("href", `#${FCM_HYPOPHOSPHATEMIA_REFERENCE_ID}`);

    fireEvent.click(screen.getByRole("button", { name: /IV Iron Replacement Therapy/i }));

    const chart = document.getElementById(FCM_HYPOPHOSPHATEMIA_REFERENCE_ID);
    expect(chart).not.toBeNull();
    expect(
      within(chart as HTMLElement).getByRole("heading", { name: FCM_HYPOPHOSPHATEMIA_REFERENCE_HEADING }),
    ).toBeInTheDocument();
  });

  it("links the inline chart from the anemia evaluator section", () => {
    renderAnemia("/anemia");

    expect(
      screen.getByRole("link", { name: FCM_HYPOPHOSPHATEMIA_REFERENCE_GALLERY_LABEL }),
    ).toHaveAttribute("href", `#${FCM_HYPOPHOSPHATEMIA_REFERENCE_ID}`);
  });

  it("switches to the anemia tab when another hematology tab opens on the chart hash", async () => {
    window.location.hash = `#${FCM_HYPOPHOSPHATEMIA_REFERENCE_ID}`;

    renderAnemia(`/anemia?tab=esr#${FCM_HYPOPHOSPHATEMIA_REFERENCE_ID}`);

    await waitFor(() => {
      expect(document.getElementById(FCM_HYPOPHOSPHATEMIA_REFERENCE_ID)).not.toBeNull();
    });
    expect(screen.getByRole("heading", { name: "IV Iron Replacement Therapy" })).toBeInTheDocument();
  });

  it("places the chart on the FCM hypophosphatemia page under the introductory note", () => {
    render(<FCMHypophosphatemia />);

    const intro = screen.getByText(/FGF23-mediated renal phosphate wasting/);
    const chart = document.getElementById(FCM_HYPOPHOSPHATEMIA_REFERENCE_ID);
    const phosphate = screen.getByText("Serum Phosphate (mmol/L)");
    expect(chart).not.toBeNull();
    expect(intro.compareDocumentPosition(chart as HTMLElement) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(chart!.compareDocumentPosition(phosphate) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("indexes the chart in the image gallery, search, and command palette", () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[`/images?image=${FCM_HYPOPHOSPHATEMIA_REFERENCE_ID}`]}>
          <ImageGallery />
        </MemoryRouter>
      </HelmetProvider>,
    );

    const images = [...container.querySelectorAll("main img")].map((img) => img.getAttribute("src"));
    expect(images).toEqual([FCM_HYPOPHOSPHATEMIA_REFERENCE_SRC]);
    expect(container.textContent).toContain(FCM_HYPOPHOSPHATEMIA_REFERENCE_GALLERY_LABEL);
    expect(container.textContent).toContain("Iron Therapy");

    const hits = rankClinicalTopics(FCM_HYPOPHOSPHATEMIA_REFERENCE_SEARCH.label);
    expect(hits[0]?.id).toBe(FCM_HYPOPHOSPHATEMIA_REFERENCE_SEARCH.id);
    expect(hits[0]?.path).toBe(FCM_HYPOPHOSPHATEMIA_REFERENCE_PATH);

    const palette = SEARCH_ITEMS.find((item) => item.id === FCM_HYPOPHOSPHATEMIA_REFERENCE_SEARCH.id);
    expect(palette?.path).toBe(FCM_HYPOPHOSPHATEMIA_REFERENCE_SEARCH.path);
    expect(palette?.label).toBe(FCM_HYPOPHOSPHATEMIA_REFERENCE_SEARCH.label);
  });
});
