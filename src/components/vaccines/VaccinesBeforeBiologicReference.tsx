import { useEffect } from "react";
import ZoomableImage from "@/components/ZoomableImage";
import {
  VACCINES_BEFORE_BIOLOGIC_ALT,
  VACCINES_BEFORE_BIOLOGIC_HEADING,
  VACCINES_BEFORE_BIOLOGIC_ID,
  VACCINES_BEFORE_BIOLOGIC_SRC,
} from "@/components/vaccines/vaccinesBeforeBiologicReference";

/**
 * Supplied vaccines-before-a-biologic reference chart.
 * Rendered on the adult vaccinations page with the other pre-immunosuppression charts.
 */
export default function VaccinesBeforeBiologicReference() {
  useEffect(() => {
    let timer = 0;
    const scroll = () => {
      window.clearTimeout(timer);
      if (window.location.hash.replace("#", "") !== VACCINES_BEFORE_BIOLOGIC_ID) return;
      timer = window.setTimeout(() => {
        document.getElementById(VACCINES_BEFORE_BIOLOGIC_ID)?.scrollIntoView?.({ block: "start" });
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
      id={VACCINES_BEFORE_BIOLOGIC_ID}
      aria-labelledby={`${VACCINES_BEFORE_BIOLOGIC_ID}-heading`}
      className="scroll-mt-28 min-w-0 space-y-3 rounded-lg border border-border bg-card p-3 sm:p-4"
    >
      <h2
        id={`${VACCINES_BEFORE_BIOLOGIC_ID}-heading`}
        className="text-base font-semibold text-foreground break-words"
      >
        {VACCINES_BEFORE_BIOLOGIC_HEADING}
      </h2>
      <ZoomableImage
        src={VACCINES_BEFORE_BIOLOGIC_SRC}
        alt={VACCINES_BEFORE_BIOLOGIC_ALT}
        loading="eager"
        className="block h-auto w-full max-w-full bg-white object-contain"
        wrapperClassName="mx-auto w-full min-w-0"
      />
    </section>
  );
}
