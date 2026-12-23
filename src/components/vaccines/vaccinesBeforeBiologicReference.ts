import vaccinesBeforeBiologicUrl from "@/assets/vaccines-before-biologic.jpg";

export const VACCINES_BEFORE_BIOLOGIC_SRC = vaccinesBeforeBiologicUrl;

/** Anchor and copy for the supplied vaccines-before-a-biologic reference chart. */

export const VACCINES_BEFORE_BIOLOGIC_ID = "vaccines-before-biologic";

export const VACCINES_BEFORE_BIOLOGIC_HEADING =
  "Vaccines before a biologic — Rheumatology pre-treatment checklist";

export const VACCINES_BEFORE_BIOLOGIC_ALT =
  "Clinical reference chart titled Vaccines before a biologic: Rheumatology pre-treatment checklist. Non-live vaccines: ideally at least 2 weeks before, and can be given during therapy. Influenza: annual; high-dose or adjuvanted preferred when indicated. Pneumococcal: PCV20 or PCV21 if indicated; review prior doses. Recombinant zoster: 2 doses; immunosuppressed adults. Hepatitis B: if susceptible and indicated. HPV: catch-up; ages 27–45 by shared decision. COVID-19, Tdap, RSV: per age, risk and local schedule. Live vaccines at least 4 weeks before: MMR if non-immune; Varicella if seronegative; Yellow fever if indicated for travel. Start biologic; generally avoid live vaccines during treatment. Clinical pearls: do not delay necessary treatment just to complete non-live vaccines. Rituximab: vaccinate before the first cycle when possible. Methotrexate: hold for 2 weeks after flu vaccination if disease activity permits. ACR 2022 vaccination guideline, CDC immunization guidance, check local schedules.";

export const VACCINES_BEFORE_BIOLOGIC_GALLERY_LABEL = "Vaccines before a Biologic";

export const VACCINES_BEFORE_BIOLOGIC_GALLERY_DESCRIPTION =
  "Rheumatology pre-treatment checklist — non-live vaccines ideally ≥2 weeks before, live vaccines ≥4 weeks before, and pearls for rituximab and methotrexate";

export const VACCINES_BEFORE_BIOLOGIC_PATH = "/adult-vaccinations";

export const VACCINES_BEFORE_BIOLOGIC_SEARCH = {
  id: VACCINES_BEFORE_BIOLOGIC_ID,
  label: VACCINES_BEFORE_BIOLOGIC_HEADING,
  path: `${VACCINES_BEFORE_BIOLOGIC_PATH}#${VACCINES_BEFORE_BIOLOGIC_ID}`,
  keywords: [
    "vaccines before a biologic",
    "rheumatology pre-treatment",
    "biologic vaccines",
    "rituximab vaccines",
    "methotrexate flu vaccine",
    "live vaccines 4 weeks",
    "non-live vaccines 2 weeks",
    "shingrix biologic",
    "acr 2022 vaccination",
  ],
} as const;
