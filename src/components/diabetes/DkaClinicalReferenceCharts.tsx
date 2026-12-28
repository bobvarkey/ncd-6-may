import { useEffect } from "react";
import ZoomableImage from "@/components/ZoomableImage";
import {
  DKA_CLINICAL_REFERENCE_CHART_CAPTION,
  DKA_CLINICAL_REFERENCE_CHARTS,
  DKA_CLINICAL_REFERENCE_CHARTS_HEADING,
  DKA_CLINICAL_REFERENCE_CHARTS_ID,
  isDkaClinicalReferenceChartHash,
} from "@/components/diabetes/dkaClinicalReferenceCharts";

/**
 * Supplied DKA clinical reference charts, in the order provided.
 * Rendered on the hyperglycemic-emergency page and the diabetes DKA/HHS guide.
 */
export default function DkaClinicalReferenceCharts() {
  useEffect(() => {
    let timer = 0;
    const scroll = () => {
      window.clearTimeout(timer);
      if (!isDkaClinicalReferenceChartHash(window.location.hash)) return;
      const id = window.location.hash.replace("#", "");
      timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView?.({ block: "start" });
      }, 50);
    };
    scroll();
    window.addEventListener("hashchange", scroll);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", scroll);
    };
  }, []);

  return (
    <section
      id={DKA_CLINICAL_REFERENCE_CHARTS_ID}
      aria-labelledby={`${DKA_CLINICAL_REFERENCE_CHARTS_ID}-heading`}
      className="scroll-mt-28 min-w-0 space-y-6 rounded-lg border border-border bg-card p-3 sm:p-4"
    >
      <h2
        id={`${DKA_CLINICAL_REFERENCE_CHARTS_ID}-heading`}
        className="text-base font-semibold text-foreground break-words"
      >
        {DKA_CLINICAL_REFERENCE_CHARTS_HEADING}
      </h2>
      {DKA_CLINICAL_REFERENCE_CHARTS.map((chart) => (
        <section
          key={chart.id}
          id={chart.id}
          aria-labelledby={`${chart.id}-heading`}
          className="scroll-mt-28 min-w-0 space-y-3"
        >
          <h3
            id={`${chart.id}-heading`}
            className="text-sm font-semibold text-foreground break-words"
          >
            {chart.heading}
          </h3>
          <ZoomableImage
            src={chart.src}
            alt={chart.alt}
            caption={DKA_CLINICAL_REFERENCE_CHART_CAPTION}
            loading="eager"
            className="block h-auto w-full max-w-full bg-white object-contain"
            wrapperClassName="mx-auto w-full min-w-0"
          />
        </section>
      ))}
    </section>
  );
}
