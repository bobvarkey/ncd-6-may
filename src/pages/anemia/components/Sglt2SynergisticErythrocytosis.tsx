import { useEffect } from "react";
import ZoomableImage from "@/components/ZoomableImage";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import {
  SGLT2_SYNERGISTIC_CORE_HEADING,
  SGLT2_SYNERGISTIC_CORE_STEPS,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ALT,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_HEADING,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_HOVER,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID,
  SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SRC,
  SGLT2_SYNERGISTIC_OSA_HEADING,
  SGLT2_SYNERGISTIC_OSA_POINTS,
  SGLT2_SYNERGISTIC_SMOKING_HEADING,
  SGLT2_SYNERGISTIC_SMOKING_POINTS,
  SGLT2_SYNERGISTIC_TRT_HEADING,
  SGLT2_SYNERGISTIC_TRT_POINTS,
  SGLT2_SYNERGISTIC_WORKUP_HEADING,
  SGLT2_SYNERGISTIC_WORKUP_STEPS,
  isSglt2SynergisticErythrocytosisHash,
} from "./sglt2SynergisticErythrocytosis";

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
 * Supplied synergistic SGLT2 erythrocytosis chart.
 * Rendered immediately after the SGLT2 inhibitor erythrocytosis chart.
 */
export default function Sglt2SynergisticErythrocytosis() {
  useEffect(() => {
    const timers: number[] = [];
    const scroll = () => {
      for (const timer of timers) window.clearTimeout(timer);
      timers.length = 0;
      if (!isSglt2SynergisticErythrocytosisHash(window.location.hash)) return;
      const run = () => {
        document.getElementById(SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID)?.scrollIntoView?.({ block: "start" });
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

  const transcriptId = `${SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID}-transcript`;

  return (
    <section
      id={SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID}
      aria-labelledby={`${SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID}-heading`}
      className="scroll-mt-32 min-w-0 space-y-3 rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-4"
    >
      <HoverCard openDelay={150} closeDelay={100}>
        <HoverCardTrigger asChild>
          <h2
            id={`${SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ID}-heading`}
            className="break-words text-base font-semibold text-foreground"
          >
            {SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_HEADING}
          </h2>
        </HoverCardTrigger>
        <HoverCardContent className="max-w-sm text-sm">
          {SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_HOVER}
        </HoverCardContent>
      </HoverCard>
      <ZoomableImage
        src={SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_SRC}
        alt={SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_ALT}
        loading="eager"
        className="block h-auto w-full max-w-full bg-white object-contain"
        wrapperClassName="mx-auto w-full min-w-0"
      />
      <div id={transcriptId} className="sr-only">
        <p>{SGLT2_SYNERGISTIC_ERYTHROCYTOSIS_HOVER}</p>
        <p>{SGLT2_SYNERGISTIC_CORE_HEADING}</p>
        <TranscriptionList items={SGLT2_SYNERGISTIC_CORE_STEPS} />
        <p>{SGLT2_SYNERGISTIC_TRT_HEADING}</p>
        <TranscriptionList items={SGLT2_SYNERGISTIC_TRT_POINTS} />
        <p>{SGLT2_SYNERGISTIC_OSA_HEADING}</p>
        <TranscriptionList items={SGLT2_SYNERGISTIC_OSA_POINTS} />
        <p>{SGLT2_SYNERGISTIC_SMOKING_HEADING}</p>
        <TranscriptionList items={SGLT2_SYNERGISTIC_SMOKING_POINTS} />
        <p>{SGLT2_SYNERGISTIC_WORKUP_HEADING}</p>
        <ol>
          {SGLT2_SYNERGISTIC_WORKUP_STEPS.map((step) => (
            <li key={step.title}>
              {step.title}. {step.detail}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
