import { useEffect } from "react";
import ZoomableImage from "@/components/ZoomableImage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  SUBCLINICAL_HYPERTHYROIDISM_ALT,
  SUBCLINICAL_HYPERTHYROIDISM_HEADING,
  SUBCLINICAL_HYPERTHYROIDISM_ID,
  SUBCLINICAL_HYPERTHYROIDISM_SRC,
} from "@/calculators/thyroid/subclinicalHyperthyroidism";

/**
 * Supplied subclinical hyperthyroidism overview and workup infographic.
 * Rendered on the thyroid calculator Reference tab.
 */
export default function SubclinicalHyperthyroidismFigure() {
  useEffect(() => {
    let timer = 0;
    const scroll = () => {
      window.clearTimeout(timer);
      if (window.location.hash.replace("#", "") !== SUBCLINICAL_HYPERTHYROIDISM_ID) return;
      timer = window.setTimeout(() => {
        document.getElementById(SUBCLINICAL_HYPERTHYROIDISM_ID)?.scrollIntoView?.({ block: "start" });
      }, 50);
    };
    scroll();
    window.addEventListener("hashchange", scroll);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", scroll);
    };
  }, []);

  return (
    <section
      id={SUBCLINICAL_HYPERTHYROIDISM_ID}
      aria-labelledby={`${SUBCLINICAL_HYPERTHYROIDISM_ID}-heading`}
      className="scroll-mt-28 min-w-0"
    >
      <Card className="clinical-card">
        <CardHeader>
          <CardTitle
            id={`${SUBCLINICAL_HYPERTHYROIDISM_ID}-heading`}
            className="text-base"
          >
            {SUBCLINICAL_HYPERTHYROIDISM_HEADING}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ZoomableImage
            src={SUBCLINICAL_HYPERTHYROIDISM_SRC}
            alt={SUBCLINICAL_HYPERTHYROIDISM_ALT}
            loading="eager"
            className="block h-auto w-full max-w-full bg-white object-contain"
            wrapperClassName="mx-auto w-full min-w-0"
          />
        </CardContent>
      </Card>
    </section>
  );
}
