import { useEffect } from "react";
import bladderPharmacologyReferenceUrl from "@/assets/bladder-pharmacology.jpg";

export const BLADDER_PHARMACOLOGY_REFERENCE_SRC = bladderPharmacologyReferenceUrl;

/** Anchor and copy for the supplied bladder pharmacology reference chart. */

export const BLADDER_PHARMACOLOGY_REFERENCE_ID = "bladder-pharmacology";

export const BLADDER_PHARMACOLOGY_REFERENCE_PATH = "/bladder-urology";

export const BLADDER_PHARMACOLOGY_REFERENCE_HEADING =
  "Bladder Pharmacology. Four Drugs. Two Therapeutic Goals.";

export const BLADDER_PHARMACOLOGY_REFERENCE_ALT =
  "Clinical reference chart titled Bladder Pharmacology. Four Drugs. Two Therapeutic Goals. When storage is the problem (overactive bladder): mirabegron, a β3 agonist, relaxes the detrusor; oxybutynin, a muscarinic antagonist, reduces involuntary detrusor contractions. When emptying is the problem: bethanechol, a muscarinic agonist, promotes detrusor contraction, indicated in selected cases of nonobstructive urinary retention; tamsulosin, an α1 blocker, relaxes the bladder neck and prostate, indicated for BPH-associated urinary symptoms. Clinical pearl: never use bethanechol in mechanical urinary obstruction.";

export const BLADDER_PHARMACOLOGY_REFERENCE_CAPTION = "Tap to enlarge.";

export const BLADDER_PHARMACOLOGY_REFERENCE_GALLERY_LABEL =
  "Bladder Pharmacology — Four Drugs, Two Therapeutic Goals";

export const BLADDER_PHARMACOLOGY_REFERENCE_GALLERY_DESCRIPTION =
  "Mirabegron and oxybutynin for overactive bladder storage; bethanechol and tamsulosin for emptying problems, with the pearl never to use bethanechol in mechanical urinary obstruction";

export const BLADDER_PHARMACOLOGY_REFERENCE_SEARCH = {
  id: BLADDER_PHARMACOLOGY_REFERENCE_ID,
  label: BLADDER_PHARMACOLOGY_REFERENCE_HEADING,
  path: `${BLADDER_PHARMACOLOGY_REFERENCE_PATH}#${BLADDER_PHARMACOLOGY_REFERENCE_ID}`,
  keywords: [
    "bladder pharmacology",
    "overactive bladder",
    "mirabegron",
    "oxybutynin",
    "bethanechol",
    "tamsulosin",
    "bph",
    "urinary retention",
    "detrusor",
    "mechanical urinary obstruction",
  ],
} as const;

/** Open the Bladder/Urology Dosages tab when the URL hash targets the chart. */
export function useShowBladderPharmacologyReference(
  setTab: (tab: "physiology" | "dosing") => void,
) {
  useEffect(() => {
    const open = () => {
      if (window.location.hash.replace("#", "") !== BLADDER_PHARMACOLOGY_REFERENCE_ID) return;
      setTab("dosing");
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [setTab]);
}
