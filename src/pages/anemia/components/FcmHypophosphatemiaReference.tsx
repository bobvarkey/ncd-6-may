import { useEffect } from "react";
import ZoomableImage from "@/components/ZoomableImage";
import {
  FCM_HYPOPHOSPHATEMIA_REFERENCE_ALT,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_CAPTION,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_HEADING,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_ID,
  FCM_HYPOPHOSPHATEMIA_REFERENCE_SRC,
} from "@/pages/anemia/components/fcmHypophosphatemiaReference";

/**
 * Supplied FCM / Injectafer hypophosphatemia reference chart.
 * Rendered in the IV iron FCM adverse events section and on the FCM hypophosphatemia page.
 */
export default function FcmHypophosphatemiaReference() {
  useEffect(() => {
    let timer = 0;
    const scroll = () => {
      window.clearTimeout(timer);
      if (window.location.hash.replace("#", "") !== FCM_HYPOPHOSPHATEMIA_REFERENCE_ID) return;
      timer = window.setTimeout(() => {
        document.getElementById(FCM_HYPOPHOSPHATEMIA_REFERENCE_ID)?.scrollIntoView?.({ block: "start" });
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
      id={FCM_HYPOPHOSPHATEMIA_REFERENCE_ID}
      aria-labelledby={`${FCM_HYPOPHOSPHATEMIA_REFERENCE_ID}-heading`}
      className="scroll-mt-56 min-w-0 space-y-3 rounded-lg border border-border bg-card p-3 sm:p-4"
    >
      <h2
        id={`${FCM_HYPOPHOSPHATEMIA_REFERENCE_ID}-heading`}
        className="text-base font-semibold text-foreground break-words"
      >
        {FCM_HYPOPHOSPHATEMIA_REFERENCE_HEADING}
      </h2>
      <ZoomableImage
        src={FCM_HYPOPHOSPHATEMIA_REFERENCE_SRC}
        alt={FCM_HYPOPHOSPHATEMIA_REFERENCE_ALT}
        caption={FCM_HYPOPHOSPHATEMIA_REFERENCE_CAPTION}
        loading="eager"
        className="block h-auto w-full max-w-full bg-white object-contain"
        wrapperClassName="mx-auto w-full min-w-0"
      />
    </section>
  );
}
