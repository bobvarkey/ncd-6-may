/** Supplied subclinical hyperthyroidism overview and workup infographic. */

export const SUBCLINICAL_HYPERTHYROIDISM_ID = "subclinical-hyperthyroidism";
export const SUBCLINICAL_HYPERTHYROIDISM_SRC = "/images/subclinical-hyperthyroidism.jpg";
export const SUBCLINICAL_HYPERTHYROIDISM_IMAGE_PATH = "public/images/subclinical-hyperthyroidism.jpg";
export const SUBCLINICAL_HYPERTHYROIDISM_IMAGE_SHA256 =
  "3c6c96ebc3d790152895c2e9e0d0ee22c314aef6fd8b34a6c818c95115de6bf2";
export const SUBCLINICAL_HYPERTHYROIDISM_IMAGE_BYTES = 93635;

export const SUBCLINICAL_HYPERTHYROIDISM_HEADING = "Subclinical hyperthyroidism";

export const SUBCLINICAL_HYPERTHYROIDISM_ALT =
  "Subclinical hyperthyroidism clinical overview and workup: TSH low <0.4 mIU/L with normal FT4 and FT3. Differentials: endogenous Graves disease, toxic multinodular goiter, and toxic adenoma; exogenous levothyroxine over-replacement; transient non-thyroidal illness, first trimester of pregnancy, and medications including biotin assay interference. Grade 1 TSH 0.1–0.4 mIU/L; Grade 2 TSH <0.1 mIU/L with higher atrial fibrillation and bone loss risk. Workup: repeat TSH, FT4, and FT3 in 4–6 weeks, holding biotin 48–72 h; TRAb/TSI antibodies; thyroid ultrasound or RAIU scan; manage by grade, age >65, and comorbidities. Source: ATA 2016 Ross et al.";

export const SUBCLINICAL_HYPERTHYROIDISM_GALLERY_LABEL = "Subclinical Hyperthyroidism";

export const SUBCLINICAL_HYPERTHYROIDISM_GALLERY_DESCRIPTION =
  "Subclinical hyperthyroidism overview: low TSH with normal FT4/FT3, differentials, Grade 1 vs Grade 2, and ATA 2016 workup";

export const SUBCLINICAL_HYPERTHYROIDISM_PATH = `/thyroid#${SUBCLINICAL_HYPERTHYROIDISM_ID}`;

export const SUBCLINICAL_HYPERTHYROIDISM_SEARCH = {
  id: SUBCLINICAL_HYPERTHYROIDISM_ID,
  label: SUBCLINICAL_HYPERTHYROIDISM_HEADING,
  path: SUBCLINICAL_HYPERTHYROIDISM_PATH,
  keywords: [
    "subclinical hyperthyroidism",
    "low tsh",
    "normal ft4",
    "graves",
    "toxic multinodular goiter",
    "toxic adenoma",
    "levothyroxine over-replacement",
    "biotin",
    "trab",
    "tsi",
    "raiu",
    "ata 2016",
  ],
} as const;
