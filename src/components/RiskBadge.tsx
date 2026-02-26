import { RiskLevel } from "@/lib/riskAssessment";
import { cn } from "@/lib/utils";
import { Shield, ShieldAlert, ShieldCheck } from "lucide-react";

const config: Record<RiskLevel, { icon: typeof Shield; classes: string }> = {
  Low: { icon: ShieldCheck, classes: "bg-success/10 text-success border-success/20" },
  Medium: { icon: Shield, classes: "bg-warning/10 text-warning border-warning/20" },
  High: { icon: ShieldAlert, classes: "bg-danger/10 text-danger border-danger/20 animate-pulse-alert" },
};

export function RiskBadge({ level, size = "sm" }: { level: RiskLevel; size?: "sm" | "lg" }) {
  const { icon: Icon, classes } = config[level];
  const isLg = size === "lg";
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border font-semibold", classes, isLg ? "px-4 py-1.5 text-sm" : "px-2.5 py-0.5 text-xs")}>
      <Icon className={isLg ? "h-4 w-4" : "h-3 w-3"} />
      {level} Risk
    </span>
  );
}
