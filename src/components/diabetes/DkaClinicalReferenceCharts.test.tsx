import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SEARCH_ITEMS } from "@/components/CommandPalette/CommandPalette";
import { rankClinicalTopics } from "@/components/GlobalMedSearch";
import HyperglycemicEmergency from "@/pages/HyperglycemicEmergency";
import DiabetesTreatment from "@/pages/diabetes/DiabetesTreatment";
import HyperglycemicEmergencySection from "@/pages/diabetes/HyperglycemicEmergencySection";
import ImageGallery from "@/pages/ImageGallery";
import DkaClinicalReferenceCharts from "./DkaClinicalReferenceCharts";
import {
  DKA_CLINICAL_ESSENTIALS_ALT,
  DKA_CLINICAL_ESSENTIALS_HEADING,
  DKA_CLINICAL_ESSENTIALS_ID,
  DKA_CLINICAL_ESSENTIALS_SRC,
  DKA_CLINICAL_REFERENCE_CHART_CAPTION,
  DKA_CLINICAL_REFERENCE_CHART_SEARCH,
  DKA_CLINICAL_REFERENCE_CHARTS,
  DKA_CLINICAL_REFERENCE_CHARTS_HEADING,
  DKA_CLINICAL_REFERENCE_CHARTS_ID,
  DKA_DIAGNOSING_GLUCOSE_UNDER_250_ALT,
  DKA_DIAGNOSING_GLUCOSE_UNDER_250_HEADING,
  DKA_DIAGNOSING_GLUCOSE_UNDER_250_ID,
  DKA_DIAGNOSING_GLUCOSE_UNDER_250_SRC,
  DKA_RESOLUTION_CHECK_BLOOD_KETONES_ALT,
  DKA_RESOLUTION_CHECK_BLOOD_KETONES_HEADING,
  DKA_RESOLUTION_CHECK_BLOOD_KETONES_ID,
  DKA_RESOLUTION_CHECK_BLOOD_KETONES_SRC,
} from "./dkaClinicalReferenceCharts";

const originalScrollIntoView = Element.prototype.scrollIntoView;

afterEach(() => {
  window.location.hash = "";
  Element.prototype.scrollIntoView = originalScrollIntoView;
  vi.restoreAllMocks();
});

function chartImages() {
  return DKA_CLINICAL_REFERENCE_CHARTS.map((chart) =>
    within(document.getElementById(chart.id) as HTMLElement).getByRole("img", { name: chart.alt }),
  );
}

describe("DKA clinical reference charts", () => {
  it("renders all three zoomable charts in order under stable anchors", () => {
    render(<DkaClinicalReferenceCharts />);

    const block = document.getElementById(DKA_CLINICAL_REFERENCE_CHARTS_ID);
    expect(block).not.toBeNull();
    expect(block).toHaveClass("scroll-mt-28");
    expect(block).toHaveClass("min-w-0");
    expect(
      within(block as HTMLElement).getByRole("heading", { name: DKA_CLINICAL_REFERENCE_CHARTS_HEADING }),
    ).toBeInTheDocument();

    const first = document.getElementById(DKA_CLINICAL_ESSENTIALS_ID);
    const second = document.getElementById(DKA_DIAGNOSING_GLUCOSE_UNDER_250_ID);
    const third = document.getElementById(DKA_RESOLUTION_CHECK_BLOOD_KETONES_ID);
    expect(first).not.toBeNull();
    expect(second).not.toBeNull();
    expect(third).not.toBeNull();
    expect(first!.compareDocumentPosition(second!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(second!.compareDocumentPosition(third!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    const images = chartImages();
    expect(images.map((image) => image.getAttribute("src"))).toEqual([
      DKA_CLINICAL_ESSENTIALS_SRC,
      DKA_DIAGNOSING_GLUCOSE_UNDER_250_SRC,
      DKA_RESOLUTION_CHECK_BLOOD_KETONES_SRC,
    ]);
    for (const image of images) {
      expect(image).toHaveClass("object-contain", "max-w-full", "w-full");
    }

    expect(within(first as HTMLElement).getByRole("heading", { name: DKA_CLINICAL_ESSENTIALS_HEADING })).toBeInTheDocument();
    expect(within(second as HTMLElement).getByRole("heading", { name: DKA_DIAGNOSING_GLUCOSE_UNDER_250_HEADING })).toBeInTheDocument();
    expect(within(third as HTMLElement).getByRole("heading", { name: DKA_RESOLUTION_CHECK_BLOOD_KETONES_HEADING })).toBeInTheDocument();
    expect(screen.getAllByText(DKA_CLINICAL_REFERENCE_CHART_CAPTION)).toHaveLength(3);
    expect(screen.getByRole("button", { name: `Zoom: ${DKA_CLINICAL_ESSENTIALS_ALT}` })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: `Zoom: ${DKA_DIAGNOSING_GLUCOSE_UNDER_250_ALT}` })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: `Zoom: ${DKA_RESOLUTION_CHECK_BLOOD_KETONES_ALT}` })).toBeInTheDocument();
  });

  it("opens the image viewer and zooms in when a chart is tapped", () => {
    render(<DkaClinicalReferenceCharts />);

    fireEvent.click(screen.getByRole("button", { name: `Zoom: ${DKA_CLINICAL_ESSENTIALS_ALT}` }));

    const dialog = screen.getByRole("dialog");
    const enlarged = within(dialog).getByRole("img", { name: DKA_CLINICAL_ESSENTIALS_ALT });
    expect(enlarged).toHaveAttribute("src", DKA_CLINICAL_ESSENTIALS_SRC);
    expect(within(dialog).getByText("1.0×")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByTitle("Zoom in (+)"));
    expect(within(dialog).getByText("1.5×")).toBeInTheDocument();
  });

  it("scrolls the matching chart into view when the page opens on its hash", async () => {
    window.location.hash = `#${DKA_DIAGNOSING_GLUCOSE_UNDER_250_ID}`;
    const scrolled: Element[] = [];
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this);
    };

    render(
      <MemoryRouter>
        <HyperglycemicEmergency />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(scrolled.some((el) => el.id === DKA_DIAGNOSING_GLUCOSE_UNDER_250_ID)).toBe(true);
    });
  });

  it("does not scroll a chart when a different hash is set", async () => {
    window.location.hash = "#unrelated";
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;

    render(
      <MemoryRouter>
        <HyperglycemicEmergency />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(document.getElementById(DKA_CLINICAL_ESSENTIALS_ID)).not.toBeNull();
    });
    expect(scroll).not.toHaveBeenCalled();
  });

  it("places the three charts in order on the hyperglycemic emergency page after the algorithm flowcharts", () => {
    render(
      <MemoryRouter>
        <HyperglycemicEmergency />
      </MemoryRouter>,
    );

    const flowcharts = screen.getByText("Clinical Algorithm Flowcharts");
    const charts = document.getElementById(DKA_CLINICAL_REFERENCE_CHARTS_ID);
    const criteria = screen.getByText("Diagnostic Criteria & Management Pathway");
    expect(charts).not.toBeNull();
    expect(flowcharts.compareDocumentPosition(charts as HTMLElement) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(charts!.compareDocumentPosition(criteria) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(chartImages().map((image) => image.getAttribute("src"))).toEqual([
      DKA_CLINICAL_ESSENTIALS_SRC,
      DKA_DIAGNOSING_GLUCOSE_UNDER_250_SRC,
      DKA_RESOLUTION_CHECK_BLOOD_KETONES_SRC,
    ]);
  });

  it("places the same three charts on the diabetes DKA/HHS guide", () => {
    render(
      <MemoryRouter>
        <HyperglycemicEmergencySection />
      </MemoryRouter>,
    );

    const flowcharts = screen.getByText("Clinical Algorithm Flowcharts");
    const charts = document.getElementById(DKA_CLINICAL_REFERENCE_CHARTS_ID);
    const criteria = screen.getByText("Diagnostic Criteria & Management Pathway");
    expect(charts).not.toBeNull();
    expect(flowcharts.compareDocumentPosition(charts as HTMLElement) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(charts!.compareDocumentPosition(criteria) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(chartImages().map((image) => image.getAttribute("src"))).toEqual([
      DKA_CLINICAL_ESSENTIALS_SRC,
      DKA_DIAGNOSING_GLUCOSE_UNDER_250_SRC,
      DKA_RESOLUTION_CHECK_BLOOD_KETONES_SRC,
    ]);
  });

  it("opens the DKA/HHS tab on diabetes treatment when a chart hash is present", async () => {
    window.location.hash = `#${DKA_CLINICAL_ESSENTIALS_ID}`;

    render(
      <MemoryRouter>
        <DiabetesTreatment />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(document.getElementById(DKA_CLINICAL_ESSENTIALS_ID)).not.toBeNull();
    });
    expect(screen.getByText("DKA/HHS Guide")).toBeInTheDocument();
    expect(chartImages()).toHaveLength(3);
  });

  it("indexes the charts in the image gallery, search, and command palette", () => {
    for (const chart of DKA_CLINICAL_REFERENCE_CHARTS) {
      const { container } = render(
        <HelmetProvider>
          <MemoryRouter initialEntries={[`/images?image=${chart.id}`]}>
            <ImageGallery />
          </MemoryRouter>
        </HelmetProvider>,
      );

      const images = [...container.querySelectorAll("main img")].map((img) => img.getAttribute("src"));
      expect(images).toEqual([chart.src]);
      expect(container.textContent).toContain(chart.galleryLabel);
      expect(container.textContent).toContain("Hyperglycemic Emergency");
    }

    for (const entry of DKA_CLINICAL_REFERENCE_CHART_SEARCH) {
      const hits = rankClinicalTopics(entry.label);
      expect(hits[0]?.id).toBe(entry.id);
      expect(hits[0]?.path).toBe(entry.path);

      const palette = SEARCH_ITEMS.find((item) => item.id === entry.id);
      expect(palette?.path).toBe(entry.path);
      expect(palette?.label).toBe(entry.label);
    }
  });
});
