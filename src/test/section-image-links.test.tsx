import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import ImageGallery from "@/pages/ImageGallery";
import ImageLink from "@/components/ImageLink";
import SectionImageLinks from "@/components/SectionImageLinks";
import { IMAGE_CATALOG, imageGalleryHref, resolveImage } from "@/data/clinical-image-catalog";
import { IMAGE_SECTION_MAP, LINKED_GALLERY_IMAGE_IDS } from "@/data/section-image-map";
import DiabetesTreatment from "@/pages/diabetes/DiabetesTreatment";
import DiabetesOverview from "@/pages/diabetes/DiabetesOverview";
import type5DiabetesUpdate from "@/assets/type-5-diabetes-mellitus-update.png.asset.json";
import HypertensionMedicationGuide from "@/pages/hypertension/HypertensionMedicationGuide";
import HypertensionOverview from "@/pages/hypertension/HypertensionOverview";
import InsulinGuide from "@/pages/diabetes/InsulinGuide";
import Fatigue from "@/pages/Fatigue";
import Anemia from "@/pages/Anemia";
import HyperglycemicEmergency from "@/pages/HyperglycemicEmergency";
import HyperglycemicEmergencySection from "@/pages/diabetes/HyperglycemicEmergencySection";
import dkaHhsManagementAlgorithm from "@/assets/dka-hhs-management-algorithm.jpg.asset.json";
import {
  DKA_CLINICAL_ESSENTIALS_ID,
  DKA_CLINICAL_ESSENTIALS_SRC,
  DKA_DIAGNOSING_GLUCOSE_UNDER_250_ID,
  DKA_RESOLUTION_CHECK_BLOOD_KETONES_ID,
} from "@/components/diabetes/dkaClinicalReferenceCharts";

describe("gallery image mapping", () => {
  it("maps every catalog image and resolves every mapped id", () => {
    const catalogIds = IMAGE_CATALOG.map((img) => img.id).sort();
    const mappedIds = IMAGE_SECTION_MAP.map((entry) => entry.id).sort();
    expect(mappedIds).toEqual(catalogIds);

    for (const entry of IMAGE_SECTION_MAP) {
      const image = resolveImage(entry.id);
      expect(image, `mapped id ${entry.id} should resolve`).not.toBeNull();
      expect(image?.id).toBe(entry.id);
      expect(entry.sections.length).toBeGreaterThan(0);
    }
  });

  it("gives every linked image a real gallery deep-link URL", () => {
    for (const id of LINKED_GALLERY_IMAGE_IDS) {
      expect(imageGalleryHref(id)).toBe(`/images?image=${encodeURIComponent(id)}`);
      expect(resolveImage(id)?.src).toBeTruthy();
    }
  });
});

describe("SectionImageLinks", () => {
  it("renders compact hyperlinks with catalog titles and gallery URLs", () => {
    render(
      <SectionImageLinks
        heading="DKA / HHS charts"
        images={["dka-criteria", "dka-algorithm", "missing-image-id"]}
      />,
    );

    const nav = screen.getByRole("navigation", { name: "DKA / HHS charts" });
    const criteria = within(nav).getByRole("link", { name: /DKA Diagnostic Criteria/i });
    const algorithm = within(nav).getByRole("link", { name: /DKA & HHS Management Algorithm/i });
    expect(criteria).toHaveAttribute("href", "/images?image=dka-criteria");
    expect(algorithm).toHaveAttribute("href", "/images?image=dka-algorithm");
    expect(within(nav).queryByRole("link", { name: /missing-image-id/i })).toBeNull();
  });

  it("opens the zoomable viewer in place on a normal click", () => {
    render(<ImageLink imageId="fatigue-flowchart" label="View Fatigue Flowchart →" />);
    const link = screen.getByRole("link", { name: /View Fatigue Flowchart/i });
    expect(link).toHaveAttribute("href", "/images?image=fatigue-flowchart");

    fireEvent.click(link);

    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("img", { name: "Fatigue Flowchart" })).toHaveAttribute(
      "src",
      "/fatigue-flowchart.jpg",
    );
  });
});

describe("clinical sections expose image hyperlinks", () => {
  it("renders diabetes treatment algorithm links", () => {
    render(
      <MemoryRouter>
        <DiabetesTreatment />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: "Diabetes Treatment Algorithm" })).toHaveAttribute(
      "href",
      "/images?image=diabetes-treatment-algorithm",
    );
    expect(screen.getByRole("link", { name: /Insulin Icodec/i })).toHaveAttribute(
      "href",
      "/images?image=diabetes-treatment-algorithm-v2",
    );
  });

  it("renders the Type 5 diabetes update in DM types", () => {
    render(<DiabetesOverview />);

    const image = screen.getByRole("img", {
      name: /Type 5 Diabetes Mellitus recent update: malnutrition-related diabetes terminology/i,
    });
    expect(image).toHaveAttribute("src", type5DiabetesUpdate.url);
    expect(image.closest("#type-5-diabetes-update")).not.toBeNull();
  });

  it("renders the ADA 2027 hypertension-in-diabetes figure on hypertension targets", () => {
    render(<HypertensionOverview />);

    const image = screen.getByRole("img", {
      name: /ADA 2027 update infographic: hypertension management in diabetes/i,
    });
    expect(image).toHaveAttribute("src", "/images/ada-2027-htn-diabetes.jpg");
    expect(image.closest("#ada-2027-htn-diabetes")).not.toBeNull();
    expect(screen.getByText("Target Blood Pressure Guidelines")).toBeInTheDocument();
  });

  it("renders hypertension medication chart links", () => {
    render(
      <MemoryRouter>
        <HypertensionMedicationGuide />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: /HTN Medication Guide/i })).toHaveAttribute(
      "href",
      "/images?image=htn-rx",
    );
  });

  it("renders insulin guide chart links", () => {
    render(<InsulinGuide />);
    expect(screen.getByRole("link", { name: /^Insulin Types$/i })).toHaveAttribute(
      "href",
      "/images?image=insulins",
    );
  });

  it("renders the fatigue flowchart link", () => {
    render(<Fatigue />);
    expect(screen.getByRole("link", { name: /Fatigue Flowchart/i })).toHaveAttribute(
      "href",
      "/images?image=fatigue-flowchart",
    );
  });

  it("links the three DKA reference charts to their inline anchors", () => {
    render(
      <MemoryRouter>
        <HyperglycemicEmergency />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: /DKA: The Clinical Essentials/i })).toHaveAttribute(
      "href",
      `#${DKA_CLINICAL_ESSENTIALS_ID}`,
    );
    expect(screen.getByRole("link", { name: /Diagnosing DKA/i })).toHaveAttribute(
      "href",
      `#${DKA_DIAGNOSING_GLUCOSE_UNDER_250_ID}`,
    );
    expect(screen.getByRole("link", { name: /Check Blood Ketones/i })).toHaveAttribute(
      "href",
      `#${DKA_RESOLUTION_CHECK_BLOOD_KETONES_ID}`,
    );
    expect(document.getElementById(DKA_CLINICAL_ESSENTIALS_ID)).not.toBeNull();
  });

  it("links the same three DKA charts on the diabetes DKA/HHS guide", () => {
    render(
      <MemoryRouter>
        <HyperglycemicEmergencySection />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: /DKA: The Clinical Essentials/i })).toHaveAttribute(
      "href",
      `#${DKA_CLINICAL_ESSENTIALS_ID}`,
    );
    expect(document.getElementById(DKA_RESOLUTION_CHECK_BLOOD_KETONES_ID)).not.toBeNull();
  });

  it("renders anemia evaluator chart links", () => {
    render(
      <MemoryRouter>
        <Anemia />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: "Anemia Algorithm" })).toHaveAttribute(
      "href",
      "/images?image=anemia-algorithm",
    );
  });
});

describe("ImageGallery deep links open the exact image", () => {
  it("opens the zoomable viewer for ?image=", async () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/images?image=dka-algorithm"]}>
          <ImageGallery />
        </MemoryRouter>
      </HelmetProvider>,
    );

    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByRole("img", { name: "DKA & HHS Management Algorithm" })).toHaveAttribute(
      "src",
      dkaHhsManagementAlgorithm.url,
    );
    fireEvent.click(within(dialog).getByRole("button", { name: /Close image viewer/i }));
    expect(screen.getByText("Showing:")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Back to section/i })).toBeInTheDocument();
  });

  it("opens a deep-linked DKA clinical reference chart", async () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[`/images?image=${DKA_CLINICAL_ESSENTIALS_ID}`]}>
          <ImageGallery />
        </MemoryRouter>
      </HelmetProvider>,
    );

    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByRole("img", { name: "DKA: The Clinical Essentials" })).toHaveAttribute(
      "src",
      DKA_CLINICAL_ESSENTIALS_SRC,
    );
  });

  it("opens the zoomable viewer for a hash deep link", async () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/images#htn-rx"]}>
          <ImageGallery />
        </MemoryRouter>
      </HelmetProvider>,
    );

    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByRole("img", { name: "HTN Medication Guide" })).toBeInTheDocument();
  });
});
