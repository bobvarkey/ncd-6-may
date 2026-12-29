import { useEffect } from "react";
import ZoomableImage from "@/components/ZoomableImage";
import {
  THROMBOCYTOSIS_ADDRESS_CAUSE,
  THROMBOCYTOSIS_ALGORITHM_ID,
  THROMBOCYTOSIS_ALL_NEGATIVE,
  THROMBOCYTOSIS_ALT,
  THROMBOCYTOSIS_ASPIRIN_FOLLOWUP,
  THROMBOCYTOSIS_ASPIRIN_WARNING,
  THROMBOCYTOSIS_ASSESS_PARALLEL,
  THROMBOCYTOSIS_AVWS_INTRO,
  THROMBOCYTOSIS_AVWS_LABS,
  THROMBOCYTOSIS_AVWS_TESTING,
  THROMBOCYTOSIS_BCR_ACTION,
  THROMBOCYTOSIS_BCR_POSITIVE,
  THROMBOCYTOSIS_CHART_SUBTITLE,
  THROMBOCYTOSIS_CHART_TITLE,
  THROMBOCYTOSIS_CLEAR_REACTIVE_QUESTION,
  THROMBOCYTOSIS_CLONAL_CLUES,
  THROMBOCYTOSIS_CLONAL_HEADING,
  THROMBOCYTOSIS_CONFIRM_HEADING,
  THROMBOCYTOSIS_CONFIRM_POINTS,
  THROMBOCYTOSIS_CREDIT,
  THROMBOCYTOSIS_DRIVER_ACTION,
  THROMBOCYTOSIS_DRIVER_POSITIVE,
  THROMBOCYTOSIS_EMERGENCY_HEADING,
  THROMBOCYTOSIS_EMERGENCY_POINTS,
  THROMBOCYTOSIS_ET_POSSIBLE,
  THROMBOCYTOSIS_FOOTNOTE,
  THROMBOCYTOSIS_HEADING,
  THROMBOCYTOSIS_LAB_HEADING,
  THROMBOCYTOSIS_LABS,
  THROMBOCYTOSIS_NGS,
  THROMBOCYTOSIS_NO,
  THROMBOCYTOSIS_NORMALIZES,
  THROMBOCYTOSIS_PERSISTS,
  THROMBOCYTOSIS_REACTIVE_CAUSES,
  THROMBOCYTOSIS_REACTIVE_COEXIST,
  THROMBOCYTOSIS_REACTIVE_HEADING,
  THROMBOCYTOSIS_REFER,
  THROMBOCYTOSIS_REPEAT_CBC,
  THROMBOCYTOSIS_RESOLVED,
  THROMBOCYTOSIS_SOURCES,
  THROMBOCYTOSIS_SRC,
  THROMBOCYTOSIS_STOP_WORKUP,
  THROMBOCYTOSIS_TEST_CALR_MPL,
  THROMBOCYTOSIS_TEST_JAK2_BCR,
  THROMBOCYTOSIS_TRUE_QUESTION,
  THROMBOCYTOSIS_URGENT_PLATELETS,
  THROMBOCYTOSIS_URGENT_REFERRAL,
  THROMBOCYTOSIS_YES,
  isThrombocytosisAlgorithmHash,
} from "./thrombocytosisAlgorithm";

function TranscriptionList({ items }: { items: readonly string[] }) {
  return (
    <ul className="list-disc space-y-0.5 pl-4">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/**
 * Supplied thrombocytosis flowchart.
 * Rendered on the Blood thrombocytosis tab.
 */
export default function ThrombocytosisAlgorithm() {
  useEffect(() => {
    const timers: number[] = [];
    const scroll = () => {
      for (const timer of timers) window.clearTimeout(timer);
      timers.length = 0;
      if (!isThrombocytosisAlgorithmHash(window.location.hash)) return;
      const run = () => {
        document.getElementById(THROMBOCYTOSIS_ALGORITHM_ID)?.scrollIntoView?.({ block: "start" });
      };
      for (const delay of [50, 200, 500, 1000, 1800]) {
        timers.push(window.setTimeout(run, delay));
      }
    };
    scroll();
    window.addEventListener("hashchange", scroll);
    window.addEventListener("load", scroll);
    return () => {
      for (const timer of timers) window.clearTimeout(timer);
      window.removeEventListener("hashchange", scroll);
      window.removeEventListener("load", scroll);
    };
  }, []);

  const transcriptId = `${THROMBOCYTOSIS_ALGORITHM_ID}-transcript`;

  return (
    <section
      id={THROMBOCYTOSIS_ALGORITHM_ID}
      aria-labelledby={`${THROMBOCYTOSIS_ALGORITHM_ID}-heading`}
      className="scroll-mt-32 min-w-0 space-y-3 rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-4"
    >
      <h2
        id={`${THROMBOCYTOSIS_ALGORITHM_ID}-heading`}
        className="break-words text-base font-semibold text-foreground"
      >
        {THROMBOCYTOSIS_HEADING}
      </h2>
      <ZoomableImage
        src={THROMBOCYTOSIS_SRC}
        alt={THROMBOCYTOSIS_ALT}
        loading="eager"
        className="block h-auto w-full max-w-full bg-white object-contain"
        wrapperClassName="mx-auto w-full min-w-0"
      />
      <div id={transcriptId} className="sr-only">
        <p>{THROMBOCYTOSIS_CHART_TITLE}</p>
        <p>{THROMBOCYTOSIS_CHART_SUBTITLE}</p>
        <p>{THROMBOCYTOSIS_EMERGENCY_HEADING}</p>
        <TranscriptionList items={THROMBOCYTOSIS_EMERGENCY_POINTS} />
        <p>{THROMBOCYTOSIS_URGENT_REFERRAL}</p>
        <p>{THROMBOCYTOSIS_URGENT_PLATELETS}</p>
        <p>{THROMBOCYTOSIS_ASPIRIN_WARNING}</p>
        <p>{THROMBOCYTOSIS_ASPIRIN_FOLLOWUP}</p>
        <p>{THROMBOCYTOSIS_CONFIRM_HEADING}</p>
        <TranscriptionList items={THROMBOCYTOSIS_CONFIRM_POINTS} />
        <p>{THROMBOCYTOSIS_AVWS_INTRO}</p>
        <p>{THROMBOCYTOSIS_AVWS_TESTING}</p>
        <TranscriptionList items={THROMBOCYTOSIS_AVWS_LABS} />
        <p>{THROMBOCYTOSIS_TRUE_QUESTION}</p>
        <p>{THROMBOCYTOSIS_YES}</p>
        <p>{THROMBOCYTOSIS_ASSESS_PARALLEL}</p>
        <p>{THROMBOCYTOSIS_NO}</p>
        <p>{THROMBOCYTOSIS_RESOLVED}</p>
        <p>{THROMBOCYTOSIS_REACTIVE_HEADING}</p>
        <TranscriptionList items={THROMBOCYTOSIS_REACTIVE_CAUSES} />
        <p>{THROMBOCYTOSIS_LAB_HEADING}</p>
        <TranscriptionList items={THROMBOCYTOSIS_LABS} />
        <p>{THROMBOCYTOSIS_CLONAL_HEADING}</p>
        <TranscriptionList items={THROMBOCYTOSIS_CLONAL_CLUES} />
        <p>{THROMBOCYTOSIS_REACTIVE_COEXIST}</p>
        <p>{THROMBOCYTOSIS_CLEAR_REACTIVE_QUESTION}</p>
        <p>{THROMBOCYTOSIS_YES}</p>
        <p>{THROMBOCYTOSIS_ADDRESS_CAUSE}</p>
        <p>{THROMBOCYTOSIS_REPEAT_CBC}</p>
        <p>{THROMBOCYTOSIS_NORMALIZES}</p>
        <p>{THROMBOCYTOSIS_STOP_WORKUP}</p>
        <p>{THROMBOCYTOSIS_PERSISTS}</p>
        <p>{THROMBOCYTOSIS_NO}</p>
        <p>{THROMBOCYTOSIS_REFER}</p>
        <p>{THROMBOCYTOSIS_TEST_JAK2_BCR}</p>
        <p>{THROMBOCYTOSIS_TEST_CALR_MPL}</p>
        <p>{THROMBOCYTOSIS_BCR_POSITIVE}</p>
        <p>{THROMBOCYTOSIS_BCR_ACTION}</p>
        <p>{THROMBOCYTOSIS_DRIVER_POSITIVE}</p>
        <p>{THROMBOCYTOSIS_DRIVER_ACTION}</p>
        <p>{THROMBOCYTOSIS_ALL_NEGATIVE}</p>
        <p>{THROMBOCYTOSIS_ET_POSSIBLE}</p>
        <p>{THROMBOCYTOSIS_NGS}</p>
        <p>{THROMBOCYTOSIS_FOOTNOTE}</p>
        <p>{THROMBOCYTOSIS_SOURCES}</p>
        <p>{THROMBOCYTOSIS_CREDIT}</p>
      </div>
    </section>
  );
}
