import { useEffect } from "react";
import ZoomableImage from "@/components/ZoomableImage";
import {
  BLADDER_PHARMACOLOGY_REFERENCE_ALT,
  BLADDER_PHARMACOLOGY_REFERENCE_CAPTION,
  BLADDER_PHARMACOLOGY_REFERENCE_HEADING,
  BLADDER_PHARMACOLOGY_REFERENCE_ID,
  BLADDER_PHARMACOLOGY_REFERENCE_SRC,
} from "@/components/bladder/bladderPharmacologyReference";

/**
 * Supplied bladder pharmacology reference chart.
 * Rendered on the Bladder & Urology dosages tab.
 */
export default function BladderPharmacologyReference() {
  useEffect(() => {
    let timer = 0;
    const scroll = () => {
      window.clearTimeout(timer);
      if (window.location.hash.replace("#", "") !== BLADDER_PHARMACOLOGY_REFERENCE_ID) return;
      timer = window.setTimeout(() => {
        document.getElementById(BLADDER_PHARMACOLOGY_REFERENCE_ID)?.scrollIntoView?.({ block: "start" });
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
      id={BLADDER_PHARMACOLOGY_REFERENCE_ID}
      aria-labelledby={`${BLADDER_PHARMACOLOGY_REFERENCE_ID}-heading`}
      className="scroll-mt-28 min-w-0"
    >
      <div className="bladder-card min-w-0 space-y-3 rounded-xl border-2 p-3 sm:p-4">
        <h2
          id={`${BLADDER_PHARMACOLOGY_REFERENCE_ID}-heading`}
          className="font-handwritten text-lg font-bold break-words"
        >
          {BLADDER_PHARMACOLOGY_REFERENCE_HEADING}
        </h2>
        <ZoomableImage
          src={BLADDER_PHARMACOLOGY_REFERENCE_SRC}
          alt={BLADDER_PHARMACOLOGY_REFERENCE_ALT}
          caption={BLADDER_PHARMACOLOGY_REFERENCE_CAPTION}
          loading="eager"
          className="block h-auto w-full max-w-full bg-white object-contain"
          wrapperClassName="mx-auto w-full min-w-0 max-w-3xl"
        />
      </div>
    </section>
  );
}
