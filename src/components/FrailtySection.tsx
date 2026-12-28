import { useEffect, useState } from "react";
import { Activity, Footprints } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ClinicalFrailtyScale } from "@/components/ClinicalFrailtyScale";
import SectionImageLinks from "@/components/SectionImageLinks";
import {
  CHRONIC_PHYSICAL_INACTIVITY_ID,
  ChronicPhysicalInactivityReference,
} from "@/components/ChronicPhysicalInactivityReference";

export const FRAILTY_SCALES_SUBTAB = "frailty-scales";

function hashTargetsInactivity(): boolean {
  return window.location.hash.replace("#", "") === CHRONIC_PHYSICAL_INACTIVITY_ID;
}

/**
 * Frailty section with subtabs: the existing frailty scales (CFS, Karnofsky,
 * reference flowchart, modified Rankin) and the Chronic Physical Inactivity
 * reference. Used by the Geriatrics "Frailty Scale" tab and /frailty-calculator.
 */
export function FrailtySection() {
  const [subtab, setSubtab] = useState(() =>
    hashTargetsInactivity() ? CHRONIC_PHYSICAL_INACTIVITY_ID : FRAILTY_SCALES_SUBTAB,
  );

  useEffect(() => {
    const sync = () => {
      if (!hashTargetsInactivity()) return;
      setSubtab(CHRONIC_PHYSICAL_INACTIVITY_ID);
      window.setTimeout(() => {
        document.getElementById(CHRONIC_PHYSICAL_INACTIVITY_ID)?.scrollIntoView({ block: "start" });
      }, 80);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <Tabs value={subtab} onValueChange={setSubtab} className="w-full min-w-0">
      <TabsList
        aria-label="Frailty section"
        data-testid="frailty-subtabs"
        className="w-full flex-wrap min-w-0"
      >
        <TabsTrigger value={FRAILTY_SCALES_SUBTAB} className="flex-1 gap-2">
          <Activity className="h-4 w-4" />
          Frailty Scales
        </TabsTrigger>
        <TabsTrigger value={CHRONIC_PHYSICAL_INACTIVITY_ID} className="flex-1 gap-2">
          <Footprints className="h-4 w-4" />
          Chronic Physical Inactivity
        </TabsTrigger>
      </TabsList>

      <TabsContent value={FRAILTY_SCALES_SUBTAB} className="mt-6 space-y-4">
        <SectionImageLinks
          heading="Frailty charts"
          images={["frailty-cfs-scale", "frailty-scale-chart", "frailty-questionnaire"]}
        />
        <ClinicalFrailtyScale />
      </TabsContent>

      <TabsContent value={CHRONIC_PHYSICAL_INACTIVITY_ID} className="mt-6">
        <ChronicPhysicalInactivityReference />
      </TabsContent>
    </Tabs>
  );
}
