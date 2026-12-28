import { useEffect } from "react";
import ZoomableImage from "@/components/ZoomableImage";
import {
  TMA_ADAMTS13_EXCLUDES,
  TMA_ALGORITHM_ID,
  TMA_ALT,
  TMA_COMPLEMENT_AHUS,
  TMA_COMPLEMENT_FOOTNOTE,
  TMA_COMPLEMENT_PREDISPOSITION,
  TMA_COMPLEMENT_PREDISPOSITION_HEADING,
  TMA_DIC,
  TMA_DIC_DETAIL,
  TMA_ECULIZUMAB,
  TMA_EXCLUDE_DIFFERENTIAL,
  TMA_HEADING,
  TMA_INITIAL_HEADING,
  TMA_INITIAL_POINTS,
  TMA_LABS,
  TMA_NO_HEADING,
  TMA_NO_POINTS,
  TMA_NON_COMPLEMENT_CAUSES,
  TMA_NON_COMPLEMENT_QUESTION,
  TMA_PENDING_HEADING,
  TMA_PENDING_POINTS,
  TMA_POST_TRANSPLANT_AHUS,
  TMA_PREGNANCY_AHUS,
  TMA_RECOGNIZE,
  TMA_SRC,
  TMA_SUPPORTIVE_HEADING,
  TMA_SUPPORTIVE_POINTS,
  TMA_TTP,
  TMA_TTP_DETAIL,
  TMA_TTP_TREATMENT,
  TMA_YES_HEADING,
  TMA_YES_POINTS,
  isTmaAlgorithmHash,
} from "./tmaAlgorithm";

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
 * Supplied thrombotic microangiopathy flowchart.
 * Rendered on the Blood thrombotic microangiopathy tab.
 */
export default function TmaAlgorithm() {
  useEffect(() => {
    const timers: number[] = [];
    const scroll = () => {
      for (const timer of timers) window.clearTimeout(timer);
      timers.length = 0;
      if (!isTmaAlgorithmHash(window.location.hash)) return;
      const run = () => {
        document.getElementById(TMA_ALGORITHM_ID)?.scrollIntoView?.({ block: "start" });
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

  const transcriptId = `${TMA_ALGORITHM_ID}-transcript`;

  return (
    <section
      id={TMA_ALGORITHM_ID}
      aria-labelledby={`${TMA_ALGORITHM_ID}-heading`}
      className="scroll-mt-32 min-w-0 space-y-3 rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-4"
    >
      <h2
        id={`${TMA_ALGORITHM_ID}-heading`}
        className="break-words text-base font-semibold text-foreground"
      >
        {TMA_HEADING}
      </h2>
      <ZoomableImage
        src={TMA_SRC}
        alt={TMA_ALT}
        loading="eager"
        className="block h-auto w-full max-w-full bg-white object-contain"
        wrapperClassName="mx-auto w-full min-w-0"
      />
      <div id={transcriptId} className="sr-only">
        <p>{TMA_RECOGNIZE}</p>
        <TranscriptionList items={TMA_LABS} />
        <p>{TMA_DIC}</p>
        <p>{TMA_DIC_DETAIL}</p>
        <p>{TMA_SUPPORTIVE_HEADING}</p>
        <TranscriptionList items={TMA_SUPPORTIVE_POINTS} />
        <p>{TMA_INITIAL_HEADING}</p>
        <TranscriptionList items={TMA_INITIAL_POINTS} />
        <p>{TMA_PENDING_HEADING}</p>
        <TranscriptionList items={TMA_PENDING_POINTS} />
        <p>{TMA_TTP}</p>
        <p>{TMA_TTP_DETAIL}</p>
        <TranscriptionList items={TMA_TTP_TREATMENT} />
        <p>{TMA_ADAMTS13_EXCLUDES}</p>
        <p>{TMA_NON_COMPLEMENT_QUESTION}</p>
        <p>{TMA_YES_HEADING}</p>
        <TranscriptionList items={TMA_YES_POINTS} />
        {TMA_NON_COMPLEMENT_CAUSES.map((cause) => (
          <div key={cause.title}>
            <p>{cause.title}</p>
            {cause.details.length > 0 ? <TranscriptionList items={cause.details} /> : null}
            <TranscriptionList items={cause.treatment} />
          </div>
        ))}
        <p>{TMA_NO_HEADING}</p>
        <TranscriptionList items={TMA_NO_POINTS} />
        <p>{TMA_EXCLUDE_DIFFERENTIAL}</p>
        <p>{TMA_COMPLEMENT_AHUS}</p>
        <p>{TMA_PREGNANCY_AHUS}</p>
        <p>{TMA_POST_TRANSPLANT_AHUS}</p>
        <p>{TMA_ECULIZUMAB}</p>
        <p>{TMA_COMPLEMENT_PREDISPOSITION_HEADING}</p>
        <TranscriptionList items={TMA_COMPLEMENT_PREDISPOSITION} />
        <p>{TMA_COMPLEMENT_FOOTNOTE}</p>
      </div>
    </section>
  );
}
