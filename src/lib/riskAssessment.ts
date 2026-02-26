export type RiskLevel = "Low" | "Medium" | "High";

export interface VillageHealthData {
  id: string;
  villageName: string;
  symptomsCount: number;
  waterSource: string;
  date: string;
  pH: number;
  turbidity: number;
  contaminationLevel: number;
  riskLevel: RiskLevel;
  createdAt: string;
}

export function assessRisk(data: {
  symptomsCount: number;
  pH: number;
  turbidity: number;
  contaminationLevel: number;
}): RiskLevel {
  let score = 0;

  // pH risk (safe: 6.5-8.5)
  if (data.pH < 5.5 || data.pH > 9.5) score += 3;
  else if (data.pH < 6.5 || data.pH > 8.5) score += 1;

  // Turbidity (NTU, safe: <5)
  if (data.turbidity > 20) score += 3;
  else if (data.turbidity > 5) score += 1;

  // Contamination level (0-100%)
  if (data.contaminationLevel > 60) score += 3;
  else if (data.contaminationLevel > 30) score += 1;

  // Symptoms count
  if (data.symptomsCount > 20) score += 3;
  else if (data.symptomsCount > 5) score += 1;

  if (score >= 6) return "High";
  if (score >= 3) return "Medium";
  return "Low";
}
