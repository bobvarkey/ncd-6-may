import { useEffect } from "react";
import { Info } from "lucide-react";
import ZoomableImage from "@/components/ZoomableImage";
import {
  SGLT2_ERYTHROCYTOSIS_ALT,
  SGLT2_ERYTHROCYTOSIS_CAPTION,
  SGLT2_ERYTHROCYTOSIS_HEADING,
  SGLT2_ERYTHROCYTOSIS_ID,
  SGLT2_ERYTHROCYTOSIS_PEARL_HGB,
  SGLT2_ERYTHROCYTOSIS_PEARL_JAK2,
  SGLT2_ERYTHROCYTOSIS_SRC,
  isSglt2ErythrocytosisHash,
} from "./sglt2Erythrocytosis";

function Pearl({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2 rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-sm text-foreground">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}

/**
 * Supplied SGLT2 inhibitor erythrocytosis chart and clinical pearls.
 * Rendered in the erythrocytosis differential diagnosis.
 */
export default function Sglt2Erythrocytosis() {
  useEffect(() => {
    let timer = 0;
    const scroll = () => {
      window.clearTimeout(timer);
      if (!isSglt2ErythrocytosisHash(window.location.hash)) return;
      timer = window.setTimeout(() => {
        document.getElementById(SGLT2_ERYTHROCYTOSIS_ID)?.scrollIntoView?.({ block: "start" });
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
      id={SGLT2_ERYTHROCYTOSIS_ID}
      aria-labelledby={`${SGLT2_ERYTHROCYTOSIS_ID}-heading`}
      className="scroll-mt-28 min-w-0 space-y-3 rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-4"
    >
      <h2
        id={`${SGLT2_ERYTHROCYTOSIS_ID}-heading`}
        className="break-words text-base font-semibold text-foreground"
      >
        {SGLT2_ERYTHROCYTOSIS_HEADING}
      </h2>
      <Pearl>{SGLT2_ERYTHROCYTOSIS_PEARL_JAK2}</Pearl>
      <Pearl>{SGLT2_ERYTHROCYTOSIS_PEARL_HGB}</Pearl>
      <ZoomableImage
        src={SGLT2_ERYTHROCYTOSIS_SRC}
        alt={SGLT2_ERYTHROCYTOSIS_ALT}
        caption={SGLT2_ERYTHROCYTOSIS_CAPTION}
        loading="eager"
        className="block h-auto w-full max-w-full bg-white object-contain"
        wrapperClassName="mx-auto w-full min-w-0"
      />
    </section>
  );
}
