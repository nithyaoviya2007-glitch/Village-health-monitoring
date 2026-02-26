import { useHealthStore } from "@/store/healthStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RiskBadge } from "@/components/RiskBadge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BarChart3, Droplets, Users, AlertTriangle } from "lucide-react";

export function VillageDashboard() {
  const records = useHealthStore((s) => s.records);

  const totalVillages = new Set(records.map((r) => r.villageName)).size;
  const highRiskCount = records.filter((r) => r.riskLevel === "High").length;
  const avgContamination = records.length
    ? Math.round(records.reduce((a, r) => a + r.contaminationLevel, 0) / records.length)
    : 0;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Villages Monitored" value={totalVillages} />
        <StatCard icon={BarChart3} label="Total Reports" value={records.length} />
        <StatCard icon={AlertTriangle} label="High Risk Reports" value={highRiskCount} variant="danger" />
        <StatCard icon={Droplets} label="Avg. Contamination" value={`${avgContamination}%`} />
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Village Reports</CardTitle>
        </CardHeader>
        <CardContent>
          {records.length === 0 ? (
            <p className="py-8 text-center text-muted-foreground">No reports yet. Submit a health report to get started.</p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Village</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Water Source</TableHead>
                    <TableHead>Symptoms</TableHead>
                    <TableHead>pH</TableHead>
                    <TableHead>Turbidity</TableHead>
                    <TableHead>Contamination</TableHead>
                    <TableHead>Risk</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {records.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-medium">{r.villageName}</TableCell>
                      <TableCell>{r.date}</TableCell>
                      <TableCell>{r.waterSource}</TableCell>
                      <TableCell>{r.symptomsCount}</TableCell>
                      <TableCell>{r.pH.toFixed(1)}</TableCell>
                      <TableCell>{r.turbidity} NTU</TableCell>
                      <TableCell>{r.contaminationLevel}%</TableCell>
                      <TableCell><RiskBadge level={r.riskLevel} /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, variant }: { icon: typeof Users; label: string; value: string | number; variant?: "danger" }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-3 p-4">
        <div className={`rounded-lg p-2 ${variant === "danger" ? "bg-danger/10 text-danger" : "bg-primary/10 text-primary"}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}
