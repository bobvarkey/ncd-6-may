import { useEffect } from "react";
import ZoomableImage from "@/components/ZoomableImage";
import SecondaryHtnSamplePreparation from "@/components/hypertension/SecondaryHtnSamplePreparation";
import {
  PRIMARY_ALDOSTERONISM_REFERENCE_ALT,
  PRIMARY_ALDOSTERONISM_REFERENCE_CAPTION,
  PRIMARY_ALDOSTERONISM_REFERENCE_HEADING,
  PRIMARY_ALDOSTERONISM_REFERENCE_ID,
  PRIMARY_ALDOSTERONISM_REFERENCE_SRC,
} from "@/components/hypertension/primaryAldosteronismReference";

/**
 * Supplied primary aldosteronism reference chart.
 * Rendered on the secondary-hypertension workup, directly under Primary Aldosteronism.
 */
export default function PrimaryAldosteronismReference() {
  useEffect(() => {
    let timer = 0;
    const scroll = () => {
      window.clearTimeout(timer);
      if (window.location.hash.replace("#", "") !== PRIMARY_ALDOSTERONISM_REFERENCE_ID) return;
      timer = window.setTimeout(() => {
        document.getElementById(PRIMARY_ALDOSTERONISM_REFERENCE_ID)?.scrollIntoView?.({ block: "start" });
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
      id={PRIMARY_ALDOSTERONISM_REFERENCE_ID}
      aria-labelledby={`${PRIMARY_ALDOSTERONISM_REFERENCE_ID}-heading`}
      className="scroll-mt-28 min-w-0 space-y-3 rounded-lg border border-border bg-card p-3 sm:p-4"
    >
      <h2
        id={`${PRIMARY_ALDOSTERONISM_REFERENCE_ID}-heading`}
        className="text-base font-semibold text-foreground break-words"
      >
        {PRIMARY_ALDOSTERONISM_REFERENCE_HEADING}
      </h2>
      <ZoomableImage
        src={PRIMARY_ALDOSTERONISM_REFERENCE_SRC}
        alt={PRIMARY_ALDOSTERONISM_REFERENCE_ALT}
        caption={PRIMARY_ALDOSTERONISM_REFERENCE_CAPTION}
        loading="eager"
        className="block h-auto w-full max-w-full bg-white object-contain"
        wrapperClassName="mx-auto w-full min-w-0"
      />
      <SecondaryHtnSamplePreparation />
    </section>
  );
}
