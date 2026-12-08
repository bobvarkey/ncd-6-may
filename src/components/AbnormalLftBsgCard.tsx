import { Card, CardContent } from "@/components/ui/card";

export const ABNORMAL_LFT_BSG_ID = "abnormal-lft-bsg";

/** Dr Varkey's text, verbatim. Do not edit wording. */
export const ABNORMAL_LFT_BSG_BULLETS: readonly string[] = [
  "Any abnormal liver function test, no matter how much or for how long, warrants investigation and fibrosis staging.",
  "Two-step fibrosis assessment: FIB-4 <1.3 (<2.0 if >65 years) rules out advanced disease. If higher: ELF (Enhanced Liver Fibrosis) or elastography. Fibrosis if LSM (Liver Stiffness Measurement): ≥10 kPa fasting or ELF ≥9.8. This is the same threshold for MASLD, MetALD, ALD and viral hepatitis.",
  "Beware a \"low\" FIB-4 (60% sensitivity); it does not rule it out.",
  "If ALT >350 or >10× the upper limit, test for HAV IgM, HEV IgM, EBV and CMV. Ferritin and transferrin saturation for hemochromatosis. Cholestasis + inflammatory bowel disease: order direct MRCP.",
];

export const ABNORMAL_LFT_BSG_SOURCE = "Source: BSG 2026";

export function AbnormalLftBsgCard() {
  return (
    <Card
      id={ABNORMAL_LFT_BSG_ID}
      data-testid={ABNORMAL_LFT_BSG_ID}
      className="scroll-mt-24 border-primary/30"
    >
      <CardContent className="pt-6 space-y-3 text-sm">
        <ul className="list-disc pl-5 space-y-2">
          {ABNORMAL_LFT_BSG_BULLETS.map((bullet) => (
            <li key={bullet} className="break-words">
              {bullet}
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground">{ABNORMAL_LFT_BSG_SOURCE}</p>
      </CardContent>
    </Card>
  );
}
