import { useEffect } from "react";
import ZoomableImage from "@/components/ZoomableImage";
import {
  EOSINOPHILIA_AEC,
  EOSINOPHILIA_ALGORITHM_ID,
  EOSINOPHILIA_ALT,
  EOSINOPHILIA_CAPTION,
  EOSINOPHILIA_HEADING,
  EOSINOPHILIA_MYELOPROLIFERATIVE,
  EOSINOPHILIA_MYELOPROLIFERATIVE_LABS,
  EOSINOPHILIA_OTHER_HES,
  EOSINOPHILIA_OTHER_HES_LABS,
  EOSINOPHILIA_OVERLAP,
  EOSINOPHILIA_OVERLAP_CONDITIONS,
  EOSINOPHILIA_SECONDARY_CAUSES,
  EOSINOPHILIA_SECONDARY_CAUSES_HEADING,
  EOSINOPHILIA_SECONDARY_QUESTION,
  EOSINOPHILIA_SRC,
  isEosinophiliaAlgorithmHash,
} from "./eosinophiliaAlgorithm";

/**
 * Supplied eosinophilia diagnostic flowchart.
 * Rendered on the Blood eosinophilia tab.
 */
export default function Eosinophilia() {
  useEffect(() => {
    let timer = 0;
    const scroll = () => {
      window.clearTimeout(timer);
      if (!isEosinophiliaAlgorithmHash(window.location.hash)) return;
      timer = window.setTimeout(() => {
        document.getElementById(EOSINOPHILIA_ALGORITHM_ID)?.scrollIntoView?.({ block: "start" });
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
      id={EOSINOPHILIA_ALGORITHM_ID}
      aria-labelledby={`${EOSINOPHILIA_ALGORITHM_ID}-heading`}
      className="scroll-mt-28 min-w-0 space-y-4 overflow-x-clip rounded-lg border border-border bg-card p-3 sm:p-4"
    >
      <div className="min-w-0 space-y-1">
        <h2
          id={`${EOSINOPHILIA_ALGORITHM_ID}-heading`}
          className="text-base font-semibold text-foreground break-words"
        >
          {EOSINOPHILIA_HEADING}
        </h2>
        <p className="text-sm text-muted-foreground break-words">{EOSINOPHILIA_AEC}</p>
      </div>

      <ZoomableImage
        src={EOSINOPHILIA_SRC}
        alt={EOSINOPHILIA_ALT}
        caption={EOSINOPHILIA_CAPTION}
        loading="eager"
        className="block h-auto w-full max-w-full bg-white object-contain"
        wrapperClassName="mx-auto w-full min-w-0"
      />

      <div className="min-w-0 space-y-3">
        <p className="text-sm font-semibold text-foreground break-words">{EOSINOPHILIA_SECONDARY_QUESTION}</p>
        <div className="min-w-0 rounded-lg border border-border p-3">
          <p className="text-sm font-medium text-foreground">No</p>
          <p className="mt-1 text-sm font-medium text-foreground break-words">{EOSINOPHILIA_SECONDARY_CAUSES_HEADING}</p>
          <ul className="mt-1 list-disc space-y-0.5 pl-4 text-sm text-foreground/90">
            {EOSINOPHILIA_SECONDARY_CAUSES.map((cause) => (
              <li key={cause} className="break-words">{cause}</li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 space-y-3 rounded-lg border border-border p-3">
          <p className="text-sm font-medium text-foreground">Yes</p>
          <div>
            <ul className="list-disc space-y-0.5 pl-4 text-sm text-foreground/90">
              {EOSINOPHILIA_MYELOPROLIFERATIVE_LABS.map((lab) => (
                <li key={lab} className="break-words">{lab}</li>
              ))}
            </ul>
            <p className="mt-1 text-sm font-medium text-foreground break-words">{EOSINOPHILIA_MYELOPROLIFERATIVE}</p>
          </div>
          <div>
            <ul className="list-disc space-y-0.5 pl-4 text-sm text-foreground/90">
              {EOSINOPHILIA_OTHER_HES_LABS.map((lab) => (
                <li key={lab} className="break-words">{lab}</li>
              ))}
            </ul>
            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-sm text-foreground/90">
              {EOSINOPHILIA_OTHER_HES.map((syndrome) => (
                <li key={syndrome} className="break-words">{syndrome}</li>
              ))}
            </ul>
            <p className="mt-2 text-sm font-medium text-foreground break-words">{EOSINOPHILIA_OVERLAP}</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-sm text-foreground/90">
              {EOSINOPHILIA_OVERLAP_CONDITIONS.map((condition) => (
                <li key={condition} className="break-words">{condition}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
