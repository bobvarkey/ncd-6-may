import { useEffect } from "react";
import fcmHypophosphatemiaReferenceUrl from "@/assets/fcm-hypophosphatemia-reference.jpg";

export const FCM_HYPOPHOSPHATEMIA_REFERENCE_SRC = fcmHypophosphatemiaReferenceUrl;

/** Anchor and copy for the supplied FCM / Injectafer hypophosphatemia reference chart. */

export const FCM_HYPOPHOSPHATEMIA_REFERENCE_ID = "fcm-hypophosphatemia";

export const FCM_HYPOPHOSPHATEMIA_REFERENCE_HEADING = "FCM adverse events";

export const FCM_HYPOPHOSPHATEMIA_REFERENCE_ALT =
  "Clinical reference chart titled Ferric carboxymaltose (Injectafer) and hypophosphatemia. Clinical pearl: FGF23-mediated renal phosphate wasting. Incidence of hypophosphatemia in patients is 50%–75%. The two-hit FGF23 mechanism: iron deficiency increases FGF23 transcription, which is normally cleaved into inactive fragments; the carboxymaltose shell inhibits FGF23 cleavage, causing a surge in intact, biologically active FGF23 (iFGF23); high intact FGF23 acts on kidneys to trigger phosphate wasting, suppresses active vitamin D (calcitriol), and elevates PTH; severe serum phosphate drop and hypophosphatemia develop. Timeline to nadir: serum phosphate falls from infusion day 0 through week 1 to a nadir at about 2 weeks, with recovery over weeks 5–12. Diagnostic pitfall: hypophosphatemia mimics anemia, with fatigue, muscle weakness, and bone pain or myalgias; do not mistake these symptoms for persistent anemia or give repeat FCM doses. Management: monitor serum phosphate in symptomatic patients or prior to repeat FCM dosing within 3 months; halt FCM and switch to alternative low-risk IV iron formulations if future iron is needed; correct vitamin D deficiency, often with active calcitriol, because oral phosphate alone is often ineffective due to active renal wasting.";

export const FCM_HYPOPHOSPHATEMIA_REFERENCE_CAPTION = "Tap to enlarge.";

export const FCM_HYPOPHOSPHATEMIA_REFERENCE_PATH = `/anemia#${FCM_HYPOPHOSPHATEMIA_REFERENCE_ID}`;
export const FCM_HYPOPHOSPHATEMIA_REFERENCE_IRON_PATH = `/anemia?tab=iron#${FCM_HYPOPHOSPHATEMIA_REFERENCE_ID}`;
export const FCM_HYPOPHOSPHATEMIA_REFERENCE_PAGE_PATH = `/fcm-hypophosphatemia#${FCM_HYPOPHOSPHATEMIA_REFERENCE_ID}`;

export const FCM_HYPOPHOSPHATEMIA_REFERENCE_GALLERY_LABEL =
  "FCM (Injectafer) & Hypophosphatemia";

export const FCM_HYPOPHOSPHATEMIA_REFERENCE_GALLERY_DESCRIPTION =
  "FCM adverse-event chart — 50%–75% hypophosphatemia incidence, two-hit FGF23 mechanism, nadir at about 2 weeks, and monitoring before repeat dosing";

export const FCM_HYPOPHOSPHATEMIA_REFERENCE_SEARCH = {
  id: FCM_HYPOPHOSPHATEMIA_REFERENCE_ID,
  label: "FCM adverse events — Ferric carboxymaltose (Injectafer) and hypophosphatemia",
  path: FCM_HYPOPHOSPHATEMIA_REFERENCE_PATH,
  keywords: [
    "fcm adverse events",
    "fcm hypophosphatemia",
    "ferric carboxymaltose",
    "injectafer",
    "fgf23",
    "renal phosphate wasting",
    "iv iron hypophosphatemia",
    "phosphate nadir",
  ],
} as const;

export function isFcmHypophosphatemiaReferenceHash(hash: string) {
  return hash.replace("#", "") === FCM_HYPOPHOSPHATEMIA_REFERENCE_ID;
}

/** Keep the anemia or iron tab open when the URL hash targets the FCM chart. */
export function useShowFcmHypophosphatemiaReference(
  activeTab: string,
  openContainingTab: () => void,
) {
  useEffect(() => {
    const open = () => {
      if (!isFcmHypophosphatemiaReferenceHash(window.location.hash)) return;
      if (activeTab === "anemia" || activeTab === "iron") return;
      openContainingTab();
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [activeTab, openContainingTab]);
}
