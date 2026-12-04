export const PLAQUE_THRESHOLDS = {
  absoluteMm: 1.5,
  encroachmentMm: 0.5,
  relativePercent: 50,
  baselineMm: 0.8,
  riskFlagMm: 1.0,
} as const;

export type PlaqueMeasurements = {
  imt: string;
  focalThickness: string;
  encroachment: string;
  adjacentWall: string;
};

export const EMPTY_PLAQUE_MEASUREMENTS: PlaqueMeasurements = {
  imt: "", focalThickness: "", encroachment: "", adjacentWall: "",
};

export function assessPlaqueMeasurements(input: PlaqueMeasurements) {
  const errors: Partial<Record<keyof PlaqueMeasurements, string>> = {};
  const parse = (key: keyof PlaqueMeasurements) => {
    const raw = input[key].trim();
    if (!raw) return null;
    const value = Number(raw);
    if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw) || !Number.isFinite(value) || value < 0 || (key === "adjacentWall" && value === 0)) {
      errors[key] = key === "adjacentWall" ? "Enter a measurement greater than 0 mm." : "Enter a valid non-negative measurement in mm.";
      return null;
    }
    return value;
  };
  const imt = parse("imt");
  const focal = parse("focalThickness");
  const encroachment = parse("encroachment");
  const adjacent = parse("adjacentWall");
  const absolute = imt === null && focal === null ? null :
    Math.max(imt ?? 0, focal ?? 0) >= PLAQUE_THRESHOLDS.absoluteMm;
  const protrusion = encroachment === null ? null : encroachment >= PLAQUE_THRESHOLDS.encroachmentMm;
  // Absorb only floating-point representation error, never clinical rounding.
  const relativeCutoff = adjacent === null ? null : adjacent * (1 + PLAQUE_THRESHOLDS.relativePercent / 100);
  const relative = focal === null || relativeCutoff === null ? null :
    focal >= relativeCutoff - Number.EPSILON * Math.max(focal, relativeCutoff) * 4;
  const relativePercent = focal === null || adjacent === null ? null : (focal / adjacent - 1) * 100;
  const checks = [absolute, protrusion, relative];
  const hasErrors = Object.keys(errors).length > 0;
  const complete = Object.values(input).every(value => value.trim() !== "") && !hasErrors;
  const status = hasErrors ? "invalid" : checks.some(value => value === true) ? "met" : complete ? "not-met" : "incomplete";
  const imtBand = imt === null ? null : imt < PLAQUE_THRESHOLDS.baselineMm ? "baseline" : imt < PLAQUE_THRESHOLDS.absoluteMm ? "increased" : "plaque-threshold";
  return { errors, status, absolute, protrusion, relative, relativePercent, imtBand,
    riskFlag: imt === null ? null : imt >= PLAQUE_THRESHOLDS.riskFlagMm };
}