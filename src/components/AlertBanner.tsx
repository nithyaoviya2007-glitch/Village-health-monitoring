import { useHealthStore } from "@/store/healthStore";
import { AlertTriangle, X } from "lucide-react";

export function AlertBanner() {
  const records = useHealthStore((s) => s.records);
  const dismissedAlerts = useHealthStore((s) => s.dismissedAlerts);
  const dismissAlert = useHealthStore((s) => s.dismissAlert);

  const highRiskRecords = records.filter(
    (r) => r.riskLevel === "High" && !dismissedAlerts.has(r.id)
  );

  if (highRiskRecords.length === 0) return null;

  return (
    <div className="space-y-2">
      {highRiskRecords.map((r) => (
        <div
          key={r.id}
          className="flex items-center justify-between rounded-lg border border-danger/30 bg-danger/5 px-4 py-3"
        >
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-danger animate-pulse-alert" />
            <p className="text-sm font-medium text-danger">
              ⚠ High Risk Alert: <span className="font-bold">{r.villageName}</span> — 
              Water-borne disease risk is high. Contamination: {r.contaminationLevel}%, 
              Symptoms reported: {r.symptomsCount}
            </p>
          </div>
          <button
            onClick={() => dismissAlert(r.id)}
            className="ml-4 rounded-md p-1 text-danger/60 hover:bg-danger/10 hover:text-danger transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
