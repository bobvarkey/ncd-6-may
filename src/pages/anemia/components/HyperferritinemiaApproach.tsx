import { useEffect } from "react";
import ZoomableImage from "@/components/ZoomableImage";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import {
  HYPERFERRITINEMIA_APPROACH_ALT,
  HYPERFERRITINEMIA_APPROACH_HEADING,
  HYPERFERRITINEMIA_APPROACH_HOVER,
  HYPERFERRITINEMIA_APPROACH_ID,
  HYPERFERRITINEMIA_APPROACH_IMAGE_TITLE,
  HYPERFERRITINEMIA_APPROACH_SRC,
  HYPERFERRITINEMIA_ELEVATED_TSAT_HEADING,
  HYPERFERRITINEMIA_ELEVATED_TSAT_POINTS,
  HYPERFERRITINEMIA_PEARL_HEADING,
  HYPERFERRITINEMIA_PEARL_POINTS,
  HYPERFERRITINEMIA_STEP1_HEADING,
  HYPERFERRITINEMIA_STEP1_POINTS,
  HYPERFERRITINEMIA_STEP2_HEADING,
  HYPERFERRITINEMIA_STEP3_HEADING,
  HYPERFERRITINEMIA_STEP3_LEAD,
  HYPERFERRITINEMIA_STEP3_POINTS,
  HYPERFERRITINEMIA_TSAT_UNDER_45_CAUSES,
  HYPERFERRITINEMIA_TSAT_UNDER_45_HEADING,
  HYPERFERRITINEMIA_TSAT_UNDER_45_LEAD,
  isHyperferritinemiaApproachHash,
} from "./hyperferritinemiaApproach";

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
 * Supplied hyperferritinemia approach chart.
 * Rendered on the Blood iron tab after the iron studies calculator.
 */
export default function HyperferritinemiaApproach() {
  useEffect(() => {
    const timers: number[] = [];
    const scroll = () => {
      for (const timer of timers) window.clearTimeout(timer);
      timers.length = 0;
      if (!isHyperferritinemiaApproachHash(window.location.hash)) return;
      const run = () => {
        document.getElementById(HYPERFERRITINEMIA_APPROACH_ID)?.scrollIntoView?.({ block: "start" });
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

  const transcriptId = `${HYPERFERRITINEMIA_APPROACH_ID}-transcript`;

  return (
    <section
      id={HYPERFERRITINEMIA_APPROACH_ID}
      aria-labelledby={`${HYPERFERRITINEMIA_APPROACH_ID}-heading`}
      className="scroll-mt-32 min-w-0 space-y-3 rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-4"
    >
      <HoverCard openDelay={150} closeDelay={100}>
        <HoverCardTrigger asChild>
          <h2
            id={`${HYPERFERRITINEMIA_APPROACH_ID}-heading`}
            className="break-words text-base font-semibold text-foreground"
          >
            {HYPERFERRITINEMIA_APPROACH_HEADING}
          </h2>
        </HoverCardTrigger>
        <HoverCardContent className="max-w-sm text-sm">
          {HYPERFERRITINEMIA_APPROACH_HOVER}
        </HoverCardContent>
      </HoverCard>
      <ZoomableImage
        src={HYPERFERRITINEMIA_APPROACH_SRC}
        alt={HYPERFERRITINEMIA_APPROACH_ALT}
        loading="eager"
        className="block h-auto w-full max-w-full bg-white object-contain"
        wrapperClassName="mx-auto w-full min-w-0"
      />
      <div id={transcriptId} className="sr-only">
        <p>{HYPERFERRITINEMIA_APPROACH_IMAGE_TITLE}</p>
        <p>{HYPERFERRITINEMIA_STEP1_HEADING}</p>
        <TranscriptionList items={HYPERFERRITINEMIA_STEP1_POINTS} />
        <p>{HYPERFERRITINEMIA_STEP2_HEADING}</p>
        <p>{HYPERFERRITINEMIA_ELEVATED_TSAT_HEADING}</p>
        <TranscriptionList items={HYPERFERRITINEMIA_ELEVATED_TSAT_POINTS} />
        <p>{HYPERFERRITINEMIA_TSAT_UNDER_45_HEADING}</p>
        <p>{HYPERFERRITINEMIA_TSAT_UNDER_45_LEAD}</p>
        <TranscriptionList items={HYPERFERRITINEMIA_TSAT_UNDER_45_CAUSES} />
        <p>{HYPERFERRITINEMIA_STEP3_HEADING}</p>
        <p>{HYPERFERRITINEMIA_STEP3_LEAD}</p>
        <TranscriptionList items={HYPERFERRITINEMIA_STEP3_POINTS} />
        <p>{HYPERFERRITINEMIA_PEARL_HEADING}</p>
        <TranscriptionList items={HYPERFERRITINEMIA_PEARL_POINTS} />
      </div>
    </section>
  );
}
