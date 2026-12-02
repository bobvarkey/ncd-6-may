import { AlertTriangle } from "lucide-react";
import { HTN_EMERGENCY_ALGORITHM } from "@/lib/htn-emergency-algorithm";
import HypertensiveEmergencyAlgorithm from "@/pages/hypertension/HypertensiveEmergencyAlgorithm";

export default function HypertensiveEmergencyPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 space-y-4">
      <header className="flex items-start gap-3">
        <AlertTriangle className="mt-1 h-6 w-6 shrink-0 text-destructive" />
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-foreground">{HTN_EMERGENCY_ALGORITHM.title}</h1>
          <p className="text-sm text-muted-foreground">Clinician reference — not a medication-ordering tool</p>
        </div>
      </header>
      <HypertensiveEmergencyAlgorithm hideHeading />
    </div>
  );
}
